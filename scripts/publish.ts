/**
 * packages/* のうち、まだ npm にない版を公開する（.github/workflows/release.yml から呼ぶ）。
 *
 * - `pnpm pack` で workspace:* を実際の版に置き換えた tarball を作り、`npm publish` で出す
 *   （npm CLI 11.5.1 以上なら Trusted Publishing（OIDC）で認証する。NODE_AUTH_TOKEN があればそれも使える）
 *   provenance（どのコミットからビルドしたかの証明）を付ける。公開リポジトリの GitHub Actions でだけ付けられる
 * - 依存する順（トークン → コア → CSS → 各フレームワーク）に出す
 * - `--dry-run` を付けると、出す予定のものを表示して tarball を作るところまで
 * - npm にまだないパッケージは Trusted Publisher を設定できないので、トークン（NODE_AUTH_TOKEN）がなければ飛ばして警告する。
 *   初回だけ手で公開し、npm で Trusted Publisher を設定する（contributing/releasing.md）
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dryRun = process.argv.includes('--dry-run');
const root = join(import.meta.dirname, '..');
const order = ['tokens', 'core', 'css', 'react', 'vue', 'svelte', 'solid', 'angular', 'web', 'astro'];

type Manifest = { name: string; version: string; private?: boolean };

const exists = (spec: string): boolean => {
  try {
    const out = execFileSync('npm', ['view', spec, 'version', '--json'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    return out.trim() !== '';
  } catch (error) {
    const stderr = String((error as { stderr?: unknown }).stderr ?? '');
    if (stderr.includes('E404')) return false;
    throw error;
  }
};

const isPublished = (name: string, version: string): boolean => exists(`${name}@${version}`);
const isNewPackage = (name: string): boolean => !exists(name);
// actions/setup-node は registry-url を渡すと NODE_AUTH_TOKEN に仮の値を入れるので、それはトークンとみなさない
const hasToken = Boolean(process.env.NODE_AUTH_TOKEN) && process.env.NODE_AUTH_TOKEN !== 'XXXXX-XXXXX-XXXXX-XXXXX';

const dirs = readdirSync(join(root, 'packages'));
const unknown = dirs.filter((d) => !order.includes(d));
if (unknown.length > 0)
  throw new Error(`公開する順が決まっていないパッケージ: ${unknown.join(', ')}（scripts/publish.ts の order に足す）`);

const out = mkdtempSync(join(tmpdir(), 'nv-publish-'));
let published = 0;

for (const dir of order) {
  const cwd = join(root, 'packages', dir);
  const pkg = JSON.parse(readFileSync(join(cwd, 'package.json'), 'utf8')) as Manifest;
  if (pkg.private) continue;
  const id = `${pkg.name}@${pkg.version}`;
  if (isPublished(pkg.name, pkg.version)) {
    console.log(`skip ${id}（公開済み）`);
    continue;
  }
  if (!dryRun && !hasToken && isNewPackage(pkg.name)) {
    console.log(`::warning::${pkg.name} はまだ npm にないので飛ばした。初回は手で公開し、Trusted Publisher を設定する`);
    continue;
  }
  const packed = execFileSync('pnpm', ['pack', '--pack-destination', out, '--json'], { cwd, encoding: 'utf8' });
  const tarball = (JSON.parse(packed) as { filename: string }).filename;
  const tag = pkg.version.includes('-') ? 'next' : 'latest';
  if (dryRun) {
    console.log(`dry-run ${id} → ${tarball}（tag: ${tag}）`);
    continue;
  }
  execFileSync('npm', ['publish', tarball, '--access', 'public', '--tag', tag, '--provenance'], { stdio: 'inherit' });
  console.log(`published ${id}`);
  published += 1;
}

console.log(dryRun ? 'dry-run 完了' : `${published} 件公開`);
