/**
 * Tailwind を使わないサイト向けの dist/standalone.css を作る。
 * Tailwind の preflight（リセット）・トークン・部品を Tailwind でまとめる。ユーティリティは出さない
 */
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { compile, optimize } from '@tailwindcss/node';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const input = `@layer theme, base, components, utilities;
@import 'tailwindcss/preflight.css' layer(base);
@import './src/index.css';
`;

const compiler = await compile(input, { base: root, onDependency: () => {} });
const css = optimize(compiler.build([]), { minify: false }).code;

rmSync(join(root, 'dist'), { recursive: true, force: true });
mkdirSync(join(root, 'dist'), { recursive: true });
writeFileSync(join(root, 'dist/standalone.css'), `/* 生成ファイル。packages/css/src を編集して \`pnpm build\` すること */\n${css}`);
console.log('ui-css: dist/standalone.css（preflight・トークン・部品）');
