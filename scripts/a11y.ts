/**
 * Runs axe on every page of the docs site (apps/site/dist) in light and dark (.github/workflows/a11y.yml and `pnpm check:a11y`).
 * Needs `pnpm build:site` first. Fails on any violation of rules up to WCAG 2.2 AA.
 *
 * The docs show every component, so this checks the components and the site at once.
 * packages/tokens/test/contrast.test.ts also checks colour pairs, but real layering (glass, inside bands) only shows here
 */
import { AxeBuilder } from '@axe-core/playwright';
import { createReadStream, existsSync, readdirSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, relative } from 'node:path';
import { chromium } from 'playwright';

const dist = join(import.meta.dirname, '..', 'apps', 'site', 'dist');
if (!existsSync(dist)) throw new Error('apps/site/dist is missing. Run pnpm build:site first');

const types: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
  '.xml': 'application/xml',
};

const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname);
  let file = join(dist, path);
  if (!file.startsWith(dist)) return void res.writeHead(403).end();
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!existsSync(file)) return void res.writeHead(404).end();
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
});
await new Promise<void>((resolve) => server.listen(0, resolve));
const address = server.address();
const base = `http://localhost:${typeof address === 'object' && address ? address.port : 0}`;

const pages = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return pages(full);
    return entry.name === 'index.html' ? [`/${relative(dist, dir)}${relative(dist, dir) ? '/' : ''}`] : [];
  });
// Skip the 404, which is Starlight's fixed page
const urls = pages(dist).filter((p) => p !== '/404/');

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
let total = 0;

for (const url of urls) {
  for (const theme of ['light', 'dark'] as const) {
    const page = await context.newPage();
    await page.goto(base + url, { waitUntil: 'networkidle' });
    await page.evaluate((t) => document.documentElement.setAttribute('data-theme', t), theme);
    // Measure after the theme transition has finished
    await page.waitForTimeout(300);
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    for (const v of violations) {
      total += v.nodes.length;
      console.error(`✗ ${url}（${theme}）${v.id}: ${v.help}`);
      for (const node of v.nodes.slice(0, 5))
        console.error(`    ${node.target.join(' ')}  ${node.failureSummary?.split('\n')[1]?.trim() ?? ''}`);
      if (v.nodes.length > 5) console.error(`    and ${v.nodes.length - 5} more`);
    }
    if (violations.length === 0) console.log(`✓ ${url}（${theme}）`);
    await page.close();
  }
}

await browser.close();
server.close();

if (total > 0) {
  console.error(`\n${total} violations on ${urls.length} pages`);
  process.exit(1);
}
console.log(`\nNo violations on ${urls.length} pages (light and dark)`);
