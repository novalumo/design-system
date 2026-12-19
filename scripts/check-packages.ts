/**
 * Checks the tarballs we publish the way consumers use them (called from CI and `pnpm check:packages`; needs `pnpm build` first).
 *
 * 1. `pnpm pack` packages/* and check that the files the inner package.json's exports point to are in the tarball and no workspace: is left
 * 2. Create an empty consumer outside the repository and install the tarballs and frameworks (@novalumo/* point at the tarballs through overrides)
 * 3. In the consumer, check that
 *    - packages loadable from Node import and export their main names
 *    - TypeScript resolves the types of every package
 *    - an Astro + Tailwind page using ui-astro and ui-css builds and the component classes end up in the CSS
 *
 * Inside the repository workspace links make everything work, so missing files or wrong exports only show up here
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

// Collects every path an exports value points to (strings and nested conditions)
const targets = (value: unknown): string[] => {
  if (typeof value === 'string') return [value];
  if (value && typeof value === 'object') return Object.values(value).flatMap(targets);
  return [];
};

const globToRegExp = (pattern: string): RegExp => new RegExp(`^${pattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.+')}$`);

// 1. pack and the tarball contents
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
    if (!ok) fail(`${manifest.name}: ${target} from exports is not in the tarball`);
  }
  for (const [dep, range] of Object.entries({ ...manifest.dependencies, ...manifest.peerDependencies })) {
    if (range.startsWith('workspace:') || range.startsWith('catalog:')) fail(`${manifest.name}: ${dep} is still ${range}`);
  }
  const leaked = files.filter((f) => /(^|\/)(test|tests|__tests__|fixtures)\//.test(f) || f.endsWith('.test.ts'));
  if (leaked.length > 0) fail(`${manifest.name}: contains test files (${leaked.slice(0, 3).join(', ')})`);
  console.log(`✓ ${manifest.name}@${manifest.version} (${files.length} files)`);
}

// 2. The consumer. Framework versions match the ones the repository installs and tests
const installed = (name: string): string => {
  for (const base of [root, ...readdirSync(join(root, 'packages')).map((d) => join(root, 'packages', d)), join(root, 'apps', 'site')]) {
    const manifest = join(base, 'node_modules', name, 'package.json');
    if (existsSync(manifest)) return (JSON.parse(readFileSync(manifest, 'utf8')) as { version: string }).version;
  }
  throw new Error(`${name} is not installed in the repository`);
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
// Install with the same guards as the repository (one week since release, provenance downgrades, git dependencies)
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

// 3a. Load from Node (.svelte, .astro, Solid's JSX dist and Angular's partially compiled output can't be read by Node as is, so types and the build cover them)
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
    if (missing.length) { bad++; console.error('✗ ' + spec + ' is missing ' + missing.join(', ')); }
    else console.log('✓ import ' + spec);
  } catch (error) { bad++; console.error('✗ import ' + spec + ': ' + error.message); }
}
process.exit(bad ? 1 : 0);
`,
);
try {
  console.log(run('node', ['node-check.mjs'], app).trim());
} catch {
  fail('import from Node');
}

// 3b. Types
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
  console.log('✓ Types resolve');
} catch {
  fail('type resolution (tsc)');
}

// 3c. An Astro + Tailwind page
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
  <Toc label="Contents" items={[{ id: 'a', label: 'Introduction' }]} />
  <Prose><h2 id="a">Introduction</h2><p>Body</p></Prose>
  <Button>Send</Button>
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
    if (!html.includes(needle)) fail(`${needle} is missing from the Astro page`);
    if (!css.includes(`.${needle}`)) fail(`.${needle} is missing from the CSS`);
  }
  if (!css.includes('--nv-color-primary')) fail('The tokens (--nv-color-primary) are missing from the CSS');
  console.log('✓ Astro + Tailwind builds');
} catch (error) {
  fail(`Astro build: ${(error as Error).message.split('\n')[0]}`);
}

if (failures.length > 0) {
  console.error(`\n${failures.length} problems (work dir: ${work})`);
  process.exit(1);
}
console.log('\nPackage contents look good');
