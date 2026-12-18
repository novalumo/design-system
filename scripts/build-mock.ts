/** docs/mock/template.html に dist/index.css を埋め込んで docs/mock/index.html を作る（1 ファイルで開けるモック） */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const css = readFileSync(join(root, 'packages/css/dist/index.css'), 'utf8');
const template = readFileSync(join(root, 'docs/mock/template.html'), 'utf8');
writeFileSync(join(root, 'docs/mock/index.html'), template.replace('/*__NV_CSS__*/', () => css));

/* 方向性の比較ページ。ロゴのパスを埋め込む */
const logo = readFileSync(join(root, 'docs/mock/logo-paths.svg.txt'), 'utf8').trim();
const directions = readFileSync(join(root, 'docs/mock/directions.template.html'), 'utf8');
writeFileSync(join(root, 'docs/mock/directions.html'), directions.replace('/*__LOGO__*/', () => logo));
console.log('mock: docs/mock/index.html, docs/mock/directions.html');
