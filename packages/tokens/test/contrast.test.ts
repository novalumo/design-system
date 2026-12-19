import { describe, expect, it } from 'vitest';
import { composite, contrast, parseHex, type RGB } from '../src/contrast.ts';
import { brand, glass, semantic, type ThemeName } from '../src/tokens.ts';

const TEXT = 4.5; // WCAG 1.4.3（通常の文字）
const UI = 3; // WCAG 1.4.11（UI 部品・フォーカス表示）

/** [前景, 背景, 必要な比] */
type Pair = [fg: string, bg: string, min: number];

const pairsFor = (_theme: ThemeName): Pair[] => [
  // 本文・補足文字は、ページの地・面・弱い面のどれに載っても読める
  ...(['fg', 'fg-muted', 'fg-subtle'] as const).flatMap((fg) =>
    (['canvas', 'surface', 'surface-muted'] as const).map((bg): Pair => [fg, bg, TEXT]),
  ),
  // 色面の上の文字と、色面の上に置く部品の輪郭
  ...(['tint-mint', 'tint-sky', 'tint-peach'] as const).flatMap((bg): Pair[] => [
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
  // 入力欄の枠・チェックボックス・スイッチの外形
  ['border-strong', 'surface', UI],
  ['border-strong', 'canvas', UI],
  ['border-strong', 'surface-muted', UI],
  // フォーカスリング
  ['focus', 'surface', UI],
  ['focus', 'canvas', UI],
  ['focus', 'surface-muted', UI],
  // 塗りのボタンは面に対しても形が分かる
  ['primary', 'surface', UI],
  ['primary', 'canvas', UI],
  // 選んだ選択カード（primary-subtle の面）: 枠と中の文字
  ['primary', 'primary-subtle', UI],
  ['fg', 'primary-subtle', TEXT],
  ['fg-muted', 'primary-subtle', TEXT],
  // スイッチ: オフの地（border-strong）とオンの地（primary）の上の白いつまみ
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
    // 背景が何であっても読めることを、黒・白・ブランドの両端・原色で確かめる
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
