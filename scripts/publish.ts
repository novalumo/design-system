/**
 * Publishes the versions of packages/* not yet on npm (called from .github/workflows/release.yml).
 *
 * - `pnpm pack` makes tarballs with workspace:* replaced by real versions, and `npm publish` publishes them
 *   (npm CLI 11.5.1 or later authenticates with Trusted Publishing (OIDC); NODE_AUTH_TOKEN also works when set)
 *   with provenance (proof of which commit they were built from), which only GitHub Actions in a public repository can add
 * - Publishes in dependency order (tokens → core → CSS → each framework)
 * - With `--dry-run`, it lists what would be published and stops after making the tarballs
 * - Packages not yet on npm can't have a Trusted Publisher, so without a token (NODE_AUTH_TOKEN) they are skipped with a warning.
 *   Publish them by hand the first time, then set up the Trusted Publisher on npm (contributing/releasing.md)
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
// actions/setup-node puts a placeholder in NODE_AUTH_TOKEN when given registry-url, so that doesn't count as a token
const hasToken = Boolean(process.env.NODE_AUTH_TOKEN) && process.env.NODE_AUTH_TOKEN !== 'XXXXX-XXXXX-XXXXX-XXXXX';

const dirs = readdirSync(join(root, 'packages'));
const unknown = dirs.filter((d) => !order.includes(d));
if (unknown.length > 0)
  throw new Error(`Packages without a publish order: ${unknown.join(', ')} (add them to order in scripts/publish.ts)`);

const out = mkdtempSync(join(tmpdir(), 'nv-publish-'));
let published = 0;

for (const dir of order) {
  const cwd = join(root, 'packages', dir);
  const pkg = JSON.parse(readFileSync(join(cwd, 'package.json'), 'utf8')) as Manifest;
  if (pkg.private) continue;
  const id = `${pkg.name}@${pkg.version}`;
  if (isPublished(pkg.name, pkg.version)) {
    console.log(`skip ${id} (already published)`);
    continue;
  }
  if (!dryRun && !hasToken && isNewPackage(pkg.name)) {
    console.log(
      `::warning::Skipped ${pkg.name}, which is not on npm yet. Publish it by hand the first time and set up the Trusted Publisher`,
    );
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

console.log(dryRun ? 'dry-run done' : `published ${published}`);
