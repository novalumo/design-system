import type { Meta, StoryObj } from '@storybook/html-vite';
import { brand, semantic, type SemanticColor, type ThemeName } from '@novalumo/design-tokens';
import { contrast } from '@novalumo/design-tokens/contrast';

const meta = {
  title: '基本/色',
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: {
      description: {
        component:
          '意味で名前を付けた色（semantic）だけを部品で使います。ライトは温かい白（sand）、ダークは青みの slate。上のツールバーのテーマを切り替えると、それぞれの値と実際のコントラスト比が出ます。',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const themeOf = (g: Record<string, unknown>): ThemeName => (g.theme === 'dark' ? 'dark' : 'light');

const groups: Array<[string, SemanticColor[]]> = [
  ['地と面', ['canvas', 'surface', 'surface-muted', 'surface-strong', 'surface-inverse']],
  ['色面', ['tint-mint', 'tint-sky', 'tint-peach']],
  ['文字', ['fg', 'fg-muted', 'fg-subtle', 'fg-inverse', 'link']],
  ['線とフォーカス', ['border', 'border-strong', 'focus']],
  ['主色（選択・リンク）', ['primary', 'primary-hover', 'primary-subtle', 'primary-subtle-fg']],
  [
    '状態',
    [
      'success',
      'success-subtle',
      'success-fg',
      'warning',
      'warning-subtle',
      'warning-fg',
      'danger',
      'danger-subtle',
      'danger-fg',
      'info',
      'info-subtle',
      'info-fg',
    ],
  ],
];

const chip = (name: string, value: string): string => `<div style="display:grid;gap:6px">
  <div style="height:64px;border-radius:18px;background:var(--nv-color-${name});box-shadow:inset 0 0 0 1px var(--nv-color-border)"></div>
  <code style="font-size:12px;font-weight:700">${name}</code>
  <span style="font-size:12px;color:var(--nv-color-fg-muted);font-variant-numeric:tabular-nums">${value}</span>
</div>`;

export const 意味の色: Story = {
  render: (_args, { globals }) => {
    const t = semantic[themeOf(globals)] as Record<SemanticColor, string>;
    return `<div style="display:grid;gap:32px">${groups
      .map(
        ([title, names]) => `<section style="display:grid;gap:12px">
          <h3 class="nv-heading" style="margin:0;font-size:16px">${title}</h3>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:16px">${names.map((n) => chip(n, t[n])).join('')}</div>
        </section>`,
      )
      .join('')}</div>`;
  },
};

const pairs: Array<[string, SemanticColor, SemanticColor, number]> = [
  ['本文', 'fg', 'canvas', 4.5],
  ['補足', 'fg-muted', 'surface', 4.5],
  ['ミントの面の文字', 'fg', 'tint-mint', 4.5],
  ['スカイの面の補足', 'fg-muted', 'tint-sky', 4.5],
  ['ピーチの面の補足', 'fg-muted', 'tint-peach', 4.5],
  ['主ボタン', 'fg-inverse', 'surface-inverse', 4.5],
  ['リンク', 'link', 'surface', 4.5],
  ['選択した印', 'primary-fg', 'primary', 3],
  ['入力欄の枠', 'border-strong', 'surface', 3],
  ['フォーカスの輪', 'focus', 'canvas', 3],
  ['エラーの文字', 'danger-fg', 'danger-subtle', 4.5],
];

export const コントラスト: Story = {
  render: (_args, { globals }) => {
    const t = semantic[themeOf(globals)] as Record<SemanticColor, string>;
    const rows = pairs
      .map(([label, fg, bg, min]) => {
        const r = contrast(t[fg], t[bg]);
        return `<tr>
          <td><span style="display:inline-grid;place-items:center;width:64px;height:40px;border-radius:12px;background:${t[bg]};color:${t[fg]};font-weight:700;box-shadow:inset 0 0 0 1px var(--nv-color-border)">あ Aa</span></td>
          <td>${label}<br><code style="font-size:12px;color:var(--nv-color-fg-muted)">${fg} / ${bg}</code></td>
          <td style="text-align:right;font-variant-numeric:tabular-nums;font-weight:700">${r.toFixed(2)}:1</td>
          <td style="text-align:right;color:var(--nv-color-fg-muted)">${min}:1 以上</td>
        </tr>`;
      })
      .join('');
    return `<table style="border-collapse:separate;border-spacing:0 8px;font-size:14px;width:100%;max-width:640px">
      <caption style="text-align:left;font-size:13px;color:var(--nv-color-fg-muted);padding-bottom:4px">文字は 4.5:1、部品の輪郭とフォーカスは 3:1（WCAG 2.2 AA）。同じ組み合わせはテストでも毎回検証しています。</caption>
      <thead><tr><th scope="col"><span class="nv-visually-hidden">見本</span></th><th scope="col" style="text-align:left">組み合わせ</th><th scope="col" style="text-align:right">比</th><th scope="col" style="text-align:right">基準</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>`;
  },
};

export const ブランドのグラデーション: Story = {
  render: (_args, { globals }) => {
    const b = brand[themeOf(globals)];
    return `<div style="display:grid;gap:12px;max-width:520px">
      <div style="height:140px;border-radius:32px;background:var(--nv-brand-gradient)"></div>
      <p style="margin:0;font-size:14px;color:var(--nv-color-fg-muted)"><code>${b.from}</code> → <code>${b.to}</code>。上に文字を置くときは <code>${brand.ink}</code> だけを使います。面や飾り（円・NEW・いまの手順）に使い、文字色には使いません。</p>
    </div>`;
  },
};
