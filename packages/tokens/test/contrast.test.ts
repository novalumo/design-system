import { describe, expect, it } from 'vitest';
import { composite, contrast, parseHex, type RGB } from '../src/contrast.ts';
import { brand, glass, semantic, type ThemeName } from '../src/tokens.ts';

const TEXT = 4.5; // WCAG 1.4.3 (normal text)
const UI = 3; // WCAG 1.4.11 (UI components, focus indicators)

/** [foreground, background, required ratio] */
type Pair = [fg: string, bg: string, min: number];

const pairsFor = (_theme: ThemeName): Pair[] => [
  // Body and secondary text are readable on the page background, surfaces and subtle surfaces
  ...(['fg', 'fg-muted', 'fg-subtle'] as const).flatMap((fg) =>
    (['canvas', 'surface', 'surface-muted'] as const).map((bg): Pair => [fg, bg, TEXT]),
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
  ).flatMap((bg): Pair[] => [
    ['fg', bg, TEXT],
    ['fg-muted', bg, TEXT],
    ['link', bg, TEXT],
    ['border-strong', bg, UI],
    ['focus', bg, UI],
  ]),
  ['fg-inverse', 'surface-inverse', TEXT],
  ['link', 'surface', TEXT],
  ['link', 'canvas', TEXT],
  ['primary-fg', 'primary', TEXT],
  ['primary-fg', 'primary-hover', TEXT],
  ['primary-subtle-fg', 'primary-subtle', TEXT],
  ['fg-inverse', 'danger', TEXT],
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

for (const theme of ['light', 'dark'] as const) {
  describe(`semantic colors (${theme})`, () => {
    const c = semantic[theme] as Record<string, string>;
    for (const [fg, bg, min] of pairsFor(theme)) {
      it(`${fg} on ${bg} >= ${min}:1`, () => {
        expect(contrast(c[fg]!, c[bg]!)).toBeGreaterThanOrEqual(min);
      });
    }
  });

  describe(`glass (${theme})`, () => {
    const g = glass[theme];
    const c = semantic[theme];
    // Check it stays readable over anything: black, white, both brand ends and pure colours
    const backdrops: RGB[] = ['#000000', '#ffffff', brand[theme].from, brand[theme].to, '#ff0000', '#0000ff'].map(parseHex);
    for (const backdrop of backdrops) {
      const bg = composite(g.tint as unknown as RGB, g.alpha, backdrop);
      for (const fg of ['fg', 'fg-muted'] as const) {
        it(`${fg} on glass over rgb(${backdrop.join(',')}) >= 4.5:1`, () => {
          expect(contrast(c[fg], bg)).toBeGreaterThanOrEqual(TEXT);
        });
      }
    }
  });
}

describe('brand gradient', () => {
  it.each([brand.light.from, brand.light.to, brand.dark.from, brand.dark.to])('brand ink on %s >= 4.5:1', (stop) => {
    expect(contrast(brand.ink, stop)).toBeGreaterThanOrEqual(TEXT);
  });
});
