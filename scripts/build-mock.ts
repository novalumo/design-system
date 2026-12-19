/**
 * Turns the mock into HTML that opens as a single file.
 * - docs/mock/index.html      … template.html with dist/standalone.css and the logo embedded
 * - docs/mock/directions.html … the direction comparison page (a record of the discussion)
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p: string) => readFileSync(join(root, p), 'utf8');
const css = read('packages/css/dist/standalone.css');
const logo = read('docs/mock/logo-paths.svg.txt').trim();

writeFileSync(
  join(root, 'docs/mock/index.html'),
  read('docs/mock/template.html')
    .replace('/*__NV_CSS__*/', () => css)
    .replace('/*__LOGO__*/', () => logo),
);
writeFileSync(
  join(root, 'docs/mock/directions.html'),
  read('docs/mock/directions.template.html').replace('/*__LOGO__*/', () => logo),
);
console.log('mock: docs/mock/index.html, docs/mock/directions.html');
