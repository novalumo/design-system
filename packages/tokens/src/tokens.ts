/**
 * Novalumo デザインシステムのトークン（唯一の定義元）。
 *
 * - palette: 生の色。部品から直接は使わず、semantic を経由する
 * - semantic: 役割ごとの色。light / dark の 2 テーマを持つ。部品と各サイトはこれだけを参照する
 * - それ以外（角丸・余白・文字・影・ガラス・動き）はテーマに依存しない
 *
 * コントラストは test/contrast.test.ts で WCAG 2.2 AA を検証している。色を変えたらテストを通すこと。
 */

export const palette = {
  white: '#ffffff',
  black: '#000000',
  /** 少しだけ青みのあるニュートラル */
  gray: {
    25: '#fafbfc',
    50: '#f4f6f9',
    100: '#eceff4',
    200: '#dde2ea',
    300: '#c4cbd6',
    400: '#98a2b3',
    500: '#5d677d',
    600: '#4c566a',
    700: '#363f50',
    800: '#232a37',
    900: '#151a24',
    950: '#0b0f17',
  },
  /** ブランドの青（#009efd）を軸にした主色 */
  blue: {
    50: '#eef7ff',
    100: '#d9edff',
    200: '#b3dcff',
    300: '#7cc4ff',
    400: '#3eaaff',
    500: '#0a8cf0',
    600: '#0068c9',
    700: '#0054a6',
    800: '#004385',
    900: '#06386b',
    950: '#082442',
  },
  /** ブランドのミント（#2af598） */
  mint: {
    50: '#e9fef4',
    100: '#c9fbe3',
    200: '#95f6c9',
    300: '#52eeab',
    400: '#2af598',
    500: '#10c47a',
    600: '#079a5f',
    700: '#067a4d',
    800: '#08603f',
    900: '#0a4f35',
    950: '#032c1d',
  },
  red: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d',
    950: '#450a0a',
  },
  amber: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
    950: '#451a03',
  },
} as const;

const p = palette;

/** ブランドのグラデーション。文字色は必ず brandInk を使う（両端とも 6.5:1 以上） */
export const brand = {
  from: '#2af598',
  to: '#009efd',
  gradient: 'linear-gradient(120deg, #2af598 0%, #009efd 100%)',
  ink: '#0b1220',
} as const;

export type ThemeName = 'light' | 'dark';

/**
 * 役割ごとの色。キーは CSS 変数 `--nv-color-<key>` と Tailwind の `bg-<key>` / `text-<key>` などになる。
 * 文字色（fg*・*-fg・link）は、それぞれ想定する背景に対して 4.5:1 以上。
 * 枠線のうち border-strong・focus は UI 部品の識別に使うので 3:1 以上（WCAG 1.4.11）。
 * border は装飾の区切り線で、コントラストの要件はない。
 */
export const semantic = {
  light: {
    canvas: p.gray[50],
    surface: p.white,
    'surface-muted': p.gray[100],
    'surface-strong': p.gray[200],
    'surface-inverse': p.gray[900],
    fg: p.gray[900],
    'fg-muted': p.gray[600],
    'fg-subtle': p.gray[500],
    'fg-inverse': p.white,
    border: p.gray[200],
    'border-strong': p.gray[500],
    primary: p.blue[600],
    'primary-hover': p.blue[700],
    'primary-fg': p.white,
    'primary-subtle': p.blue[50],
    'primary-subtle-fg': p.blue[700],
    link: p.blue[600],
    focus: p.blue[600],
    success: p.mint[700],
    'success-subtle': p.mint[50],
    'success-fg': p.mint[800],
    warning: p.amber[700],
    'warning-subtle': p.amber[50],
    'warning-fg': p.amber[800],
    danger: p.red[700],
    'danger-hover': p.red[800],
    'danger-subtle': p.red[50],
    'danger-fg': p.red[700],
    info: p.blue[600],
    'info-subtle': p.blue[50],
    'info-fg': p.blue[700],
  },
  dark: {
    canvas: p.gray[950],
    surface: p.gray[900],
    'surface-muted': p.gray[800],
    'surface-strong': p.gray[700],
    'surface-inverse': p.gray[50],
    fg: p.gray[50],
    'fg-muted': p.gray[300],
    'fg-subtle': p.gray[400],
    'fg-inverse': p.gray[950],
    border: p.gray[800],
    'border-strong': p.gray[400],
    primary: p.blue[400],
    'primary-hover': p.blue[300],
    'primary-fg': p.gray[950],
    'primary-subtle': '#0c2440',
    'primary-subtle-fg': p.blue[200],
    link: p.blue[300],
    focus: p.blue[300],
    success: p.mint[400],
    'success-subtle': '#062a1c',
    'success-fg': p.mint[300],
    warning: p.amber[400],
    'warning-subtle': '#2e1a05',
    'warning-fg': p.amber[300],
    danger: p.red[400],
    'danger-hover': p.red[300],
    'danger-subtle': '#3a0d0d',
    'danger-fg': p.red[300],
    info: p.blue[400],
    'info-subtle': '#0c2440',
    'info-fg': p.blue[200],
  },
} as const satisfies Record<ThemeName, Record<string, string>>;

export type SemanticColor = keyof (typeof semantic)['light'];

/**
 * 透明感（すりガラス）。文字を載せてよいのは alpha が minAlpha 以上の面だけ。
 * 背景が真っ黒・真っ白のどちらでも、fg / fg-muted が 4.5:1 を保てる値にしてある（テストで検証）。
 * prefers-reduced-transparency と backdrop-filter 非対応のブラウザでは不透明（solid）になる。
 */
export const glass = {
  light: { tint: [255, 255, 255], alpha: 0.82, solid: p.white, border: 'rgb(255 255 255 / 0.65)', hairline: 'rgb(21 26 36 / 0.08)' },
  dark: { tint: [21, 26, 36], alpha: 0.78, solid: p.gray[900], border: 'rgb(255 255 255 / 0.10)', hairline: 'rgb(0 0 0 / 0.4)' },
  blur: '20px',
  saturate: '180%',
} as const;

/** 角丸。操作部品は md（入力欄）か full（ボタン・チップ）、面は lg、浮く面は xl */
export const radius = {
  xs: '6px',
  sm: '10px',
  md: '14px',
  lg: '20px',
  xl: '28px',
  full: '9999px',
} as const;

/** 4px グリッド */
export const space = {
  0: '0',
  0.5: '2px',
  1: '4px',
  1.5: '6px',
  2: '8px',
  3: '12px',
  4: '16px',
  5: '20px',
  6: '24px',
  8: '32px',
  10: '40px',
  12: '48px',
  16: '64px',
  20: '80px',
  24: '96px',
} as const;

/** 操作部品の高さ。最小でも 32px（WCAG 2.2 2.5.8 の 24px を上回る） */
export const controlSize = {
  sm: '32px',
  md: '40px',
  lg: '48px',
} as const;

export const font = {
  sans: "'Figtree', 'Noto Sans JP', system-ui, -apple-system, 'Hiragino Sans', 'Yu Gothic UI', sans-serif",
  mono: "'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace",
} as const;

export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
} as const;

/** [font-size, line-height]。本文は日本語を前提に行間を広めにとる */
export const fontSize = {
  xs: ['12px', '1.6'],
  sm: ['14px', '1.65'],
  md: ['16px', '1.75'],
  lg: ['18px', '1.7'],
  xl: ['20px', '1.6'],
  '2xl': ['24px', '1.45'],
  '3xl': ['30px', '1.35'],
  '4xl': ['36px', '1.25'],
  '5xl': ['48px', '1.15'],
  '6xl': ['60px', '1.08'],
} as const;

/** フラットが基本。影は浮いている面（メニュー・ダイアログ・トースト）にだけ使う */
export const shadow = {
  none: 'none',
  float: '0 1px 2px rgb(11 15 23 / 0.06), 0 8px 24px rgb(11 15 23 / 0.08)',
  overlay: '0 2px 6px rgb(11 15 23 / 0.08), 0 24px 64px rgb(11 15 23 / 0.16)',
} as const;

export const motion = {
  fast: '120ms',
  base: '200ms',
  slow: '320ms',
  ease: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
} as const;

export const tokens = { palette, brand, semantic, glass, radius, space, controlSize, font, fontWeight, fontSize, shadow, motion };
export default tokens;
