/**
 * src/tokens.ts から次を生成する。
 * - dist/tokens.css   … CSS 変数（--nv-*）。ライト / ダークは `data-theme` と OS の設定で切り替わる
 * - dist/tailwind.css … Tailwind CSS v4 の `@theme inline`（`bg-surface`・`text-fg`・`rounded-lg` などで使える）
 * - dist/tokens.json  … ほかのツール（Figma・ネイティブアプリ）向け
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  tokens,
  brand,
  brandGradient,
  controlSize,
  font,
  fontSize,
  fontWeight,
  glass,
  motion,
  palette,
  radius,
  semantic,
  shadow,
  space,
} from '../src/tokens.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
mkdirSync(dist, { recursive: true });

const decl = (entries: [string, string][], indent = '  ') => entries.map(([k, v]) => `${indent}${k}: ${v};`).join('\n');
const spaceKey = (k: string) => k.replace('.', '_');

const paletteVars: [string, string][] = [
  ['--nv-white', palette.white],
  ['--nv-black', palette.black],
  ...(['sand', 'slate', 'blue', 'mint', 'red', 'amber'] as const).flatMap((name) =>
    Object.entries(palette[name]).map(([step, v]): [string, string] => [`--nv-${name}-${step}`, v]),
  ),
];

const themeVars = (t: 'light' | 'dark'): [string, string][] => {
  const g = glass[t];
  return [
    ...Object.entries(semantic[t]).map(([k, v]): [string, string] => [`--nv-color-${k}`, v]),
    ['--nv-brand-from', brand[t].from],
    ['--nv-brand-to', brand[t].to],
    ['--nv-brand-gradient', brandGradient(t)],
    ['--nv-glass-bg', `rgb(${g.tint.join(' ')} / ${g.alpha})`],
    ['--nv-glass-solid', g.solid],
    ['--nv-glass-border', g.border],
    ['--nv-glass-hairline', g.hairline],
    ['color-scheme', t],
  ];
};

const staticVars: [string, string][] = [
  ['--nv-brand-ink', brand.ink],
  ['--nv-glass-blur', glass.blur],
  ['--nv-glass-saturate', glass.saturate],
  ...Object.entries(radius).map(([k, v]): [string, string] => [`--nv-radius-${k}`, v]),
  ...Object.entries(space).map(([k, v]): [string, string] => [`--nv-space-${spaceKey(k)}`, v]),
  ...Object.entries(controlSize).map(([k, v]): [string, string] => [`--nv-control-${k}`, v]),
  ['--nv-font-sans', font.sans],
  ['--nv-font-display', font.display],
  ['--nv-font-mono', font.mono],
  ...Object.entries(fontWeight).map(([k, v]): [string, string] => [`--nv-font-weight-${k}`, v]),
  ...Object.entries(fontSize).flatMap(([k, [size, lh]]): [string, string][] => [
    [`--nv-text-${k}`, size],
    [`--nv-text-${k}-lh`, lh],
  ]),
  ...Object.entries(shadow).map(([k, v]): [string, string] => [`--nv-shadow-${k}`, v]),
  ['--nv-duration-fast', motion.fast],
  ['--nv-duration-base', motion.base],
  ['--nv-duration-slow', motion.slow],
  ['--nv-ease', motion.ease],
];

const header = '/* 生成ファイル。packages/tokens/src/tokens.ts を編集して `pnpm build` すること */\n';

const tokensCss = `${header}
:root {
${decl(paletteVars)}
${decl(staticVars)}
}

/* ライト（既定） */
:root,
[data-theme='light'] {
${decl(themeVars('light'))}
}

/* ダーク: data-theme="dark" を指定したとき */
[data-theme='dark'] {
${decl(themeVars('dark'))}
}

/* ダーク: data-theme を指定しておらず、OS がダークのとき */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) {
${decl(themeVars('dark'), '    ')}
  }
}
`;

/* Tailwind v4: 変数を参照する形で出すので、テーマの切り替えは tokens.css に任せられる */
const tw: [string, string][] = [
  ...Object.keys(semantic.light).map((k): [string, string] => [`--color-${k}`, `var(--nv-color-${k})`]),
  ['--color-brand-from', 'var(--nv-brand-from)'],
  ['--color-brand-to', 'var(--nv-brand-to)'],
  ['--color-brand-ink', 'var(--nv-brand-ink)'],
  ['--color-glass', 'var(--nv-glass-bg)'],
  ...(['sand', 'slate', 'blue', 'mint', 'red', 'amber'] as const).flatMap((name) =>
    Object.keys(palette[name]).map((step): [string, string] => [`--color-${name}-${step}`, `var(--nv-${name}-${step})`]),
  ),
  ...Object.keys(radius).map((k): [string, string] => [`--radius-${k}`, `var(--nv-radius-${k})`]),
  ['--font-sans', 'var(--nv-font-sans)'],
  ['--font-display', 'var(--nv-font-display)'],
  ['--font-mono', 'var(--nv-font-mono)'],
  ...Object.keys(fontSize).flatMap((k): [string, string][] => [
    [`--text-${k}`, `var(--nv-text-${k})`],
    [`--text-${k}--line-height`, `var(--nv-text-${k}-lh)`],
  ]),
  ['--shadow-float', 'var(--nv-shadow-float)'],
  ['--shadow-overlay', 'var(--nv-shadow-overlay)'],
  ['--ease-nv', 'var(--nv-ease)'],
];

const tailwindCss = `${header}
@import './tokens.css';

@theme inline {
${decl(tw)}
}

@utility bg-brand-gradient {
  background-image: var(--nv-brand-gradient);
  color: var(--nv-brand-ink);
}
`;

writeFileSync(join(dist, 'tokens.css'), tokensCss);
writeFileSync(join(dist, 'tailwind.css'), tailwindCss);
writeFileSync(join(dist, 'tokens.json'), `${JSON.stringify(tokens, null, 2)}\n`);
console.log('tokens: dist/tokens.css, dist/tailwind.css, dist/tokens.json');
