import { describe, expect, it } from 'vitest';
import { composite, contrast, parseHex, type RGB } from '../src/contrast.ts';
import { checkTheme, contrastPairs, resolveTheme } from '../src/theme.ts';
import { brand, glass, semantic } from '../src/tokens.ts';

const TEXT = 4.5; // WCAG 1.4.3 (normal text)

for (const theme of ['light', 'dark'] as const) {
  describe(`semantic colors (${theme})`, () => {
    const c = resolveTheme(theme);
    for (const [fg, bg, min] of contrastPairs) {
      it(`${fg} on ${bg} >= ${min}:1`, () => {
        expect(contrast(c[fg], c[bg])).toBeGreaterThanOrEqual(min);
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

describe('checkTheme', () => {
  it('passes the default colours', () => {
    expect(checkTheme('light')).toEqual([]);
    expect(checkTheme('dark')).toEqual([]);
  });
  it('reports the pairs a product colour breaks', () => {
    expect(checkTheme('light', { action: '#f59e0b', 'action-fg': '#ffffff' })).toEqual([
      { theme: 'light', fg: 'action-fg', bg: 'action', ratio: 2.15, min: 4.5 },
    ]);
    expect(checkTheme('light', { action: '#f59e0b', 'action-fg': '#0c0a09' })).toEqual([]);
  });
  it('checks action against surface-inverse when it is not set', () => {
    expect(checkTheme('light', { 'surface-inverse': '#f59e0b' }).map((f) => `${f.fg}/${f.bg}`)).toEqual([
      'fg-inverse/surface-inverse',
      'action-fg/action',
    ]);
  });
  it('rejects a colour it cannot read', () => {
    expect(() => checkTheme('light', { primary: 'var(--red)' })).toThrow('primary');
  });
});
