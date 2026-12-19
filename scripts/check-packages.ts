/**
 * npm に出す tarball を、使う人と同じ形で確かめる（CI と `pnpm check:packages` から呼ぶ。先に `pnpm build` が要る）。
 *
 * 1. packages/* を `pnpm pack` し、中の package.json の exports が指すファイルが tarball に入っているか・workspace: が残っていないかを見る
 * 2. リポジトリの外に空の利用側を作り、tarball とフレームワークを入れる（@novalumo/* は overrides で tarball に向ける）
 * 3. 利用側で次を確かめる
 *    - Node から読み込めるパッケージを import し、主な名前が出ていること
 *    - TypeScript から全パッケージの型が解決できること
 *    - Astro + Tailwind で ui-astro・ui-css を使ったページがビルドでき、部品のクラスが CSS に入ること
 *
 * リポジトリの中ではワークスペースのリンクで動くので、files の漏れや exports の誤りはここでしか見つからない
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const work = mkdtempSync(join(tmpdir(), 'nv-packages-'));
const tarballs = join(work, 'tarballs');
const app = join(work, 'app');
mkdirSync(tarballs);
mkdirSync(join(app, 'src', 'pages'), { recursive: true });

type Manifest = {
  name: string;
  version: string;
  private?: boolean;
  exports?: unknown;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
};

const run = (cmd: string, args: string[], cwd: string): string =>
  execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });

const failures: string[] = [];
const fail = (message: string) => {
  failures.push(message);
  console.error(`✗ ${message}`);
};

// exports の値（文字列・条件の入れ子）から、指しているパスをすべて取り出す
const targets = (value: unknown): string[] => {
  if (typeof value === 'string') return [value];
  if (value && typeof value === 'object') return Object.values(value).flatMap(targets);
  return [];
};

const globToRegExp = (pattern: string): RegExp => new RegExp(`^${pattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.+')}$`);

// 1. pack と tarball の中身
const packed = new Map<string, { file: string; manifest: Manifest }>();
for (const dir of readdirSync(join(root, 'packages'))) {
  const cwd = join(root, 'packages', dir);
  const source = JSON.parse(readFileSync(join(cwd, 'package.json'), 'utf8')) as Manifest;
  if (source.private) continue;
  const { filename } = JSON.parse(run('pnpm', ['pack', '--pack-destination', tarballs, '--json'], cwd)) as {
    filename: string;
  };
  const files = run('tar', ['-tzf', filename], work)
    .split('\n')
    .filter(Boolean)
    .map((f) => f.replace(/^package\//, ''));
  const manifest = JSON.parse(run('tar', ['-xOzf', filename, 'package/package.json'], work)) as Manifest;
  packed.set(manifest.name, { file: filename, manifest });

  for (const target of targets(manifest.exports)) {
    const path = target.replace(/^\.\//, '');
    const ok = path.includes('*') ? files.some((f) => globToRegExp(path).test(f)) : files.includes(path);
    if (!ok) fail(`${manifest.name}: exports の ${target} が tarball にない`);
  }
  for (const [dep, range] of Object.entries({ ...manifest.dependencies, ...manifest.peerDependencies })) {
    if (range.startsWith('workspace:') || range.startsWith('catalog:')) fail(`${manifest.name}: ${dep} が ${range} のまま`);
  }
  const leaked = files.filter((f) => /(^|\/)(test|tests|__tests__|fixtures)\//.test(f) || f.endsWith('.test.ts'));
  if (leaked.length > 0) fail(`${manifest.name}: テスト用のファイルが入っている（${leaked.slice(0, 3).join(', ')}）`);
  console.log(`✓ ${manifest.name}@${manifest.version}（${files.length} ファイル）`);
}

// 2. 利用側。フレームワークの版はリポジトリで入れて確かめている版にそろえる
const installed = (name: string): string => {
  for (const base of [root, ...readdirSync(join(root, 'packages')).map((d) => join(root, 'packages', d)), join(root, 'apps', 'site')]) {
    const manifest = join(base, 'node_modules', name, 'package.json');
    if (existsSync(manifest)) return (JSON.parse(readFileSync(manifest, 'utf8')) as { version: string }).version;
  }
  throw new Error(`${name} がリポジトリに入っていない`);
};
const peers = new Set([...packed.values()].flatMap(({ manifest }) => Object.keys(manifest.peerDependencies ?? {})));
const tools = ['typescript', '@tailwindcss/vite', 'astro', 'tailwindcss', '@types/react'];
const local = Object.fromEntries([...packed].map(([name, { file }]) => [name, `file:${file}`]));

writeFileSync(
  join(app, 'package.json'),
  JSON.stringify(
    {
      name: 'nv-consumer',
      private: true,
      type: 'module',
      dependencies: { ...local, ...Object.fromEntries([...peers, ...tools].map((name) => [name, installed(name)])) },
    },
    null,
    2,
  ),
);
// リポジトリと同じ守り（公開から 1 週間・provenance の後退・git の依存）で入れる
writeFileSync(
  join(app, 'pnpm-workspace.yaml'),
  [
    'minimumReleaseAge: 10080',
    'trustPolicy: no-downgrade',
    'blockExoticSubdeps: true',
    'onlyBuiltDependencies: [esbuild]',
    'overrides:',
    ...Object.entries(local).map(([name, spec]) => `  '${name}': '${spec}'`),
    '',
  ].join('\n'),
);
run('pnpm', ['install', '--prefer-offline', '--config.confirmModulesPurge=false'], app);

// 3a. Node から読み込む（.svelte・.astro・Solid の JSX のまま出す dist・Angular の部分コンパイル済みは Node ではそのまま読めないので型とビルドで見る）
writeFileSync(
  join(app, 'node-check.mjs'),
  `
const checks = {
  '@novalumo/design-tokens': ['palette', 'semantic'],
  '@novalumo/design-tokens/contrast': ['contrast'],
  '@novalumo/ui-core': ['cx', 'tocHTML', 'treeHTML', 'enhance'],
  '@novalumo/ui-web': ['enhance', 'tocHTML'],
  '@novalumo/ui-react': ['Button', 'Toc', 'Prose'],
  '@novalumo/ui-vue': ['Button', 'Toc', 'Prose'],
};
let bad = 0;
for (const [spec, names] of Object.entries(checks)) {
  try {
    const mod = await import(spec);
    const missing = names.filter((n) => !(n in mod));
    if (missing.length) { bad++; console.error('✗ ' + spec + ' に ' + missing.join(', ') + ' がない'); }
    else console.log('✓ import ' + spec);
  } catch (error) { bad++; console.error('✗ import ' + spec + ': ' + error.message); }
}
process.exit(bad ? 1 : 0);
`,
);
try {
  console.log(run('node', ['node-check.mjs'], app).trim());
} catch {
  fail('Node からの import');
}

// 3b. 型
writeFileSync(
  join(app, 'types.ts'),
  `
import type { semantic } from '@novalumo/design-tokens';
import type { TocItem, TreeNode } from '@novalumo/ui-core';
import type { enhance } from '@novalumo/ui-web';
import type { Toc as ReactToc } from '@novalumo/ui-react';
import type { Toc as VueToc } from '@novalumo/ui-vue';
import type { Toc as SvelteToc } from '@novalumo/ui-svelte';
import type { Toc as SolidToc } from '@novalumo/ui-solid';
import type { NvToc, NV_COMPONENTS } from '@novalumo/ui-angular';

export type All = [typeof semantic, TocItem, TreeNode, typeof enhance, typeof ReactToc, typeof VueToc, typeof SvelteToc, typeof SolidToc, NvToc, typeof NV_COMPONENTS];
`,
);
writeFileSync(
  join(app, 'tsconfig.json'),
  JSON.stringify({
    compilerOptions: {
      target: 'es2022',
      module: 'preserve',
      moduleResolution: 'bundler',
      strict: true,
      noEmit: true,
      skipLibCheck: true,
      types: [],
    },
    files: ['types.ts'],
  }),
);
try {
  run('pnpm', ['exec', 'tsc', '-p', 'tsconfig.json'], app);
  console.log('✓ 型が解決できる');
} catch {
  fail('型の解決（tsc）');
}

// 3c. Astro + Tailwind のページ
writeFileSync(
  join(app, 'astro.config.mjs'),
  `import { defineConfig } from 'astro/config';\nimport tailwindcss from '@tailwindcss/vite';\nexport default defineConfig({ vite: { plugins: [tailwindcss()] } });\n`,
);
writeFileSync(join(app, 'src', 'global.css'), `@import 'tailwindcss';\n@import '@novalumo/ui-css';\n`);
writeFileSync(
  join(app, 'src', 'pages', 'index.astro'),
  `---
import { Button, Prose, Toc } from '@novalumo/ui-astro';
import '../global.css';
---
<html lang="ja" data-theme="light"><body>
  <Toc label="目次" items={[{ id: 'a', label: 'はじめに' }]} />
  <Prose><h2 id="a">はじめに</h2><p>本文</p></Prose>
  <Button>送る</Button>
</body></html>
`,
);
try {
  run('pnpm', ['exec', 'astro', 'build', '--silent'], app);
  const dist = join(app, 'dist');
  const html = readFileSync(join(dist, 'index.html'), 'utf8');
  const css = readdirSync(join(dist, '_astro'))
    .filter((f) => f.endsWith('.css'))
    .map((f) => readFileSync(join(dist, '_astro', f), 'utf8'))
    .join('');
  for (const needle of ['nv-toc__link', 'nv-prose', 'nv-button']) {
    if (!html.includes(needle)) fail(`Astro のページに ${needle} が出ていない`);
    if (!css.includes(`.${needle}`)) fail(`CSS に .${needle} がない`);
  }
  if (!css.includes('--nv-color-primary')) fail('CSS にトークン（--nv-color-primary）がない');
  console.log('✓ Astro + Tailwind でビルドできる');
} catch (error) {
  fail(`Astro のビルド: ${(error as Error).message.split('\n')[0]}`);
}

if (failures.length > 0) {
  console.error(`\n${failures.length} 件の問題（作業場所: ${work}）`);
  process.exit(1);
}
console.log('\nパッケージの中身は問題なし');
