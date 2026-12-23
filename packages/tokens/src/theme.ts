/**
 * Contrast checks for a theme. The design system runs them on its own colours, and a product runs them on the colours it overrides
 */
import { contrast } from './contrast.ts';
import { semantic, type SemanticColor, type ThemeName } from './tokens.ts';

const TEXT = 4.5; // WCAG 1.4.3 (normal text)
const UI = 3; // WCAG 1.4.11 (UI components, focus indicators)

/**
 * Colours a product can set: the semantic ones, plus action and action-fg (the primary button, and selected chips, tabs and pages).
 * Without them, action is surface-inverse and action-fg is fg-inverse
 */
export type ThemeColor = SemanticColor | 'action' | 'action-fg';

/** The hex values of a product, keyed by the part after --nv-color- */
export type ThemeColors = Partial<Record<ThemeColor, string>>;

/** [foreground, background, required ratio] */
export type ContrastPair = readonly [fg: ThemeColor, bg: ThemeColor, min: number];

/** Every pair of colours that components put on top of each other */
export const contrastPairs: readonly ContrastPair[] = [
  // Body and secondary text are readable on the page background, surfaces and subtle surfaces
  ...(['fg', 'fg-muted', 'fg-subtle'] as const).flatMap((fg) =>
    (['canvas', 'surface', 'surface-muted'] as const).map((bg): ContrastPair => [fg, bg, TEXT]),
  ),
  // Text on colour surfaces, and outlines of components placed on them
  ...(
    [
      'tint-mint',
      'tint-sky',
      'tint-peach',
      'note-red',
      'note-orange',
      'note-yellow',
      'note-green',
      'note-teal',
      'note-blue',
      'note-purple',
      'note-pink',
    ] as const
  ).flatMap((bg): ContrastPair[] => [
    ['fg', bg, TEXT],
    ['fg-muted', bg, TEXT],
    ['link', bg, TEXT],
    ['border-strong', bg, UI],
    ['focus', bg, UI],
  ]),
  ['fg-inverse', 'surface-inverse', TEXT],
  ['action-fg', 'action', TEXT],
  ['link', 'surface', TEXT],
  ['link', 'canvas', TEXT],
  ['primary-fg', 'primary', TEXT],
  ['primary-fg', 'primary-hover', TEXT],
  ['primary-subtle-fg', 'primary-subtle', TEXT],
  ['fg-inverse', 'danger', TEXT],
  // The icon in a tag's coloured circle
  ['fg-inverse', 'success', UI],
  ['fg-inverse', 'warning', UI],
  ['fg-inverse', 'border-strong', UI],
  ['fg-inverse', 'danger-hover', TEXT],
  ['success-fg', 'success-subtle', TEXT],
  ['warning-fg', 'warning-subtle', TEXT],
  ['danger-fg', 'danger-subtle', TEXT],
  ['info-fg', 'info-subtle', TEXT],
  ['danger-fg', 'surface', TEXT],
  ['success', 'surface', UI],
  ['warning', 'surface', UI],
  // Input borders and the outlines of checkboxes and switches
  ['border-strong', 'surface', UI],
  ['border-strong', 'canvas', UI],
  ['border-strong', 'surface-muted', UI],
  // Focus ring
  ['focus', 'surface', UI],
  ['focus', 'canvas', UI],
  ['focus', 'surface-muted', UI],
  // Filled buttons are distinguishable against surfaces too
  ['primary', 'surface', UI],
  ['primary', 'canvas', UI],
  // A selected choice card (primary-subtle surface): its border and text
  ['primary', 'primary-subtle', UI],
  ['fg', 'primary-subtle', TEXT],
  ['fg-muted', 'primary-subtle', TEXT],
  // Switch: the white thumb on the off track (border-strong) and the on track (primary)
  ['surface', 'border-strong', UI],
  ['primary-fg', 'primary', UI],
];

export type ContrastFailure = {
  theme: ThemeName;
  fg: ThemeColor;
  bg: ThemeColor;
  ratio: number;
  /** The ratio it has to reach */
  min: number;
};

/** A theme's colours with the product's on top */
export const resolveTheme = (theme: ThemeName, colors: ThemeColors = {}): Record<ThemeColor, string> => {
  const base = { ...semantic[theme], ...colors } as Record<SemanticColor, string>;
  return { action: base['surface-inverse'], 'action-fg': base['fg-inverse'], ...base };
};

/**
 * Pairs that miss WCAG AA once a product's colours are applied. Put it in the product's own test:
 * `expect(checkTheme('light', { primary: '#c81e3a' })).toEqual([])`. Colours are hex (#rgb or #rrggbb)
 */
export const checkTheme = (theme: ThemeName, colors: ThemeColors = {}): ContrastFailure[] => {
  for (const [key, value] of Object.entries(colors)) {
    if (!/^#([\da-f]{3}|[\da-f]{6})$/i.test(value)) throw new Error(`${key}: "${value}" is not a hex colour`);
  }
  const c = resolveTheme(theme, colors);
  return contrastPairs
    .map(([fg, bg, min]) => ({
      theme,
      fg,
      bg,
      ratio: Math.round(contrast(c[fg], c[bg]) * 100) / 100,
      min,
      ok: contrast(c[fg], c[bg]) >= min,
    }))
    .filter((r) => !r.ok)
    .map(({ ok: _, ...failure }) => failure);
};
