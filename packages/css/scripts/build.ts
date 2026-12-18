/**
 * src/*.css を 1 ファイル（dist/index.css）にまとめる。トークンの CSS 変数も先頭に入れる。
 * `@import` を解決するだけなので、ビルドツールは使わない
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const tokensCss = readFileSync(join(root, '../tokens/dist/tokens.css'), 'utf8');
const index = readFileSync(join(root, 'src/index.css'), 'utf8');

const bundled = index.replace(/@import '\.\/(.+?)';/g, (_, file: string) => readFileSync(join(root, 'src', file), 'utf8'));

mkdirSync(join(root, 'dist'), { recursive: true });
writeFileSync(join(root, 'dist/index.css'), `${tokensCss}\n${bundled}`);
writeFileSync(join(root, 'dist/components.css'), bundled);
console.log('ui-css: dist/index.css（トークン込み）, dist/components.css（部品のみ）');
