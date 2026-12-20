/**
 * Tokens of the Novalumo design system (the single source).
 *
 * - palette: raw colours. Components never use them directly, only through semantic
 * - semantic: colours by role, with light and dark themes. Components and sites reference only these
 * - everything else (radius, spacing, type, shadow, glass, motion) is theme-independent
 *
 * test/contrast.test.ts checks contrast against WCAG 2.2 AA. When you change a colour, make the test pass.
 */

export const palette = {
  white: '#ffffff',
  black: '#000000',
  /** Light theme neutrals, slightly yellow so a white base still feels warm */
  sand: {
    25: '#fdfcfa',
    50: '#faf8f5',
    100: '#f4f1ec',
    200: '#e9e4dc',
    300: '#d6cfc4',
    400: '#aea597',
    500: '#776e61',
    600: '#5c5449',
    700: '#433d35',
    800: '#2e2a24',
    900: '#1f1c18',
    950: '#13110e',
  },
  /** Dark theme neutrals, bluer for a cool look */
  slate: {
    25: '#f8fafd',
    50: '#f1f5fb',
    100: '#e6ecf5',
    200: '#d3dcea',
    300: '#b6c3d8',
    400: '#8a9ab5',
    500: '#5f6f8c',
    600: '#46546f',
    700: '#2e3a52',
    800: '#1c2639',
    900: '#121a2b',
    950: '#0a1020',
  },
  /** Primary colours built around the brand blue (#009efd) */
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
  /** The brand mint (#2af598) */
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

/**
 * The brand gradient (option B: soft mint → sky), with colours per theme.
 * Light is bright and gentle; dark leans teal → blue for a cool look. Text on it is always ink (4.5:1 or more at both ends).
 * legacy is the previous colours (#2af598 → #009efd), kept for reference until existing sites have migrated.
 */
export const brand = {
  light: { from: '#5fe8b9', to: '#38b6f8' },
  dark: { from: '#29d3c0', to: '#3d84ff' },
  angle: '120deg',
  ink: '#0b1220',
  legacy: { from: '#2af598', to: '#009efd' },
} as const;

export const brandGradient = (t: ThemeName) => `linear-gradient(${brand.angle}, ${brand[t].from} 0%, ${brand[t].to} 100%)`;

export type ThemeName = 'light' | 'dark';

/**
 * Colours by role. Keys become the CSS variables `--nv-color-<key>` and Tailwind's `bg-<key>`, `text-<key>` and so on.
 * Text colours (fg*, *-fg, link) are 4.5:1 or more against their intended backgrounds.
 * Of the borders, border-strong and focus identify UI components, so they are 3:1 or more (WCAG 1.4.11).
 * border is a decorative divider with no contrast requirement.
 */
export const semantic = {
  light: {
    canvas: '#fffdf9',
    surface: p.white,
    'surface-muted': p.sand[50],
    'surface-strong': p.sand[100],
    'surface-inverse': p.sand[900],
    /* Colour surfaces (cards, band backgrounds). Text on them is fg / fg-muted */
    'tint-mint': '#d8f6e9',
    'tint-sky': '#dcedfe',
    'tint-peach': '#ffe9d6',
    /* Note colours: colours a person picks for their own notes or labels (not states). Text on them is fg / fg-muted */
    'note-red': '#fee8e5',
    'note-orange': '#fde6cf',
    'note-yellow': '#fbf0c0',
    'note-green': '#dcf2d4',
    'note-teal': '#d2f0ec',
    'note-blue': '#e4edfa',
    'note-purple': '#f0e8fc',
    'note-pink': '#fde7f2',
    fg: p.sand[900],
    'fg-muted': p.sand[600],
    'fg-subtle': p.sand[500],
    'fg-inverse': p.white,
    border: p.sand[200],
    'border-strong': p.sand[500],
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
    canvas: p.slate[950],
    surface: p.slate[900],
    'surface-muted': p.slate[800],
    'surface-strong': p.slate[700],
    'surface-inverse': p.slate[50],
    /* Dark uses cool colours only (peach becomes indigo) */
    'tint-mint': '#0e3a3a',
    'tint-sky': '#11305c',
    'tint-peach': '#262c52',
    'note-red': '#4a1f24',
    'note-orange': '#47290f',
    'note-yellow': '#3d3510',
    'note-green': '#1b3a22',
    'note-teal': '#113a38',
    'note-blue': '#1b2d4d',
    'note-purple': '#33264f',
    'note-pink': '#47203a',
    fg: p.slate[50],
    'fg-muted': p.slate[300],
    'fg-subtle': p.slate[400],
    'fg-inverse': p.slate[950],
    border: p.slate[800],
    'border-strong': p.slate[400],
    primary: p.blue[400],
    'primary-hover': p.blue[300],
    'primary-fg': p.slate[950],
    'primary-subtle': '#0d2547',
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
    'info-subtle': '#0d2547',
    'info-fg': p.blue[200],
  },
} as const satisfies Record<ThemeName, Record<string, string>>;

export type SemanticColor = keyof (typeof semantic)['light'];

/**
 * Translucency (frosted glass). Text may only sit on surfaces whose alpha is at least minAlpha.
 * The values keep fg / fg-muted at 4.5:1 over pure black or pure white (checked by tests).
 * With prefers-reduced-transparency, or in browsers without backdrop-filter, it becomes opaque (solid).
 */
export const glass = {
  light: { tint: [255, 255, 255], alpha: 0.82, solid: p.white, border: 'rgb(255 255 255 / 0.7)', hairline: 'rgb(46 42 36 / 0.08)' },
  dark: { tint: [18, 26, 43], alpha: 0.78, solid: p.slate[900], border: 'rgb(182 195 216 / 0.14)', hairline: 'rgb(0 0 0 / 0.45)' },
  blur: '20px',
  saturate: '180%',
} as const;

/** Radius: full for controls (buttons, single-line inputs, tags), xl for surfaces, lg for surfaces inside surfaces, md for multi-line inputs */
export const radius = {
  xs: '6px',
  sm: '12px',
  md: '18px',
  lg: '24px',
  xl: '32px',
  full: '9999px',
} as const;

/** 4px grid */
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

/** Control heights. At least 32px (above the 24px of WCAG 2.2 2.5.8) */
export const controlSize = {
  sm: '32px',
  md: '40px',
  lg: '48px',
} as const;

export const font = {
  /**
   * Body text: Figtree for Latin, Noto Sans JP for Japanese (as on novalumo.com and the account).
   * Latin and Japanese can be swapped with the CSS variables `--nv-font-latin` / `--nv-font-ja`. When font names get a hash,
   * as with Astro's fonts API or next/font, pass the generated variables there
   */
  sans: "var(--nv-font-latin, 'Figtree'), var(--nv-font-ja, 'Noto Sans JP'), system-ui, -apple-system, 'Hiragino Sans', 'Yu Gothic UI', sans-serif",
  /** Headings: the body typeface in bold (not a rounded face; shapes and strokes echo the logo's roundness) */
  display:
    "var(--nv-font-latin, 'Figtree'), var(--nv-font-ja, 'Noto Sans JP'), system-ui, -apple-system, 'Hiragino Sans', 'Yu Gothic UI', sans-serif",
  mono: "'JetBrains Mono', ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace",
} as const;

export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
} as const;

/** [font-size, line-height]. Body text has generous line height for Japanese */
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

/** Flat by default. Shadows are only for floating surfaces (menus, dialogs, toasts) */
export const shadow = {
  none: 'none',
  float: '0 1px 2px rgb(46 36 24 / 0.05), 0 8px 24px rgb(46 36 24 / 0.07)',
  overlay: '0 2px 6px rgb(46 36 24 / 0.08), 0 24px 64px rgb(46 36 24 / 0.14)',
} as const;

export const motion = {
  fast: '120ms',
  base: '200ms',
  slow: '320ms',
  ease: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
} as const;

export const tokens = { palette, brand, semantic, glass, radius, space, controlSize, font, fontWeight, fontSize, shadow, motion };
export default tokens;
