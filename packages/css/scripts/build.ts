/**
 * Builds dist/standalone.css for sites without Tailwind.
 * Bundles Tailwind's preflight (reset), the tokens and the components with Tailwind. No utilities are output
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
writeFileSync(join(root, 'dist/standalone.css'), `/* Generated file. Edit packages/css/src and run \`pnpm build\` */\n${css}`);
console.log('ui-css: dist/standalone.css（preflight・トークン・部品）');
