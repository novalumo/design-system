import type { Meta, StoryObj } from '@storybook/html-vite';
import { fontSize, fontWeight } from '@novalumo/design-tokens';

const meta = {
  title: '基本/文字',
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        component:
          '欧文は Figtree、和文は Noto Sans JP（novalumo.com・アカウントと同じ）。見出しも同じ書体を太く組みます。行間は大きい文字ほど詰め、本文 16px は 1.75。',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const sample = 'ロゴの「o」をしるしに。Novalumo 2026';

export const 大きさと行間: Story = {
  render: () =>
    `<div style="display:grid;gap:20px">${Object.entries(fontSize)
      .reverse()
      .map(
        ([k, [size, lh]]) => `<div style="display:grid;grid-template-columns:120px minmax(0,1fr);gap:16px;align-items:baseline">
          <code style="font-size:12px;color:var(--nv-color-fg-muted)">text-${k}<br>${size} / ${lh}</code>
          <p style="margin:0;font-size:var(--nv-text-${k});line-height:var(--nv-text-${k}-lh);font-weight:${parseInt(size) >= 24 ? 800 : 400}">${sample}</p>
        </div>`,
      )
      .join('')}</div>`,
};

export const 太さ: Story = {
  render: () =>
    `<div style="display:grid;gap:12px">${Object.entries(fontWeight)
      .map(
        ([k, w]) =>
          `<p style="margin:0;font-size:20px;font-weight:${w}"><code style="display:inline-block;width:120px;font-size:12px;font-weight:400;color:var(--nv-color-fg-muted)">${k} ${w}</code>${sample}</p>`,
      )
      .join('')}</div>`,
};

export const 本文: Story = {
  render: () => `<article style="max-width:40em">
    <h2 class="nv-heading" style="margin:0 0 12px;font-size:var(--nv-text-3xl)">まずは、気軽にご相談ください</h2>
    <p style="margin:0 0 16px">内容が固まっていなくても大丈夫です。課題と目的をうかがい、進め方と見積りをお出しします。<a class="nv-link" href="#">これまでの事例</a>もご覧ください。</p>
    <p style="margin:0;font-size:var(--nv-text-sm);line-height:var(--nv-text-sm-lh);color:var(--nv-color-fg-muted)">補足の文字は 14px・1.65。本文中のリンクは色だけに頼らず下線を出します。</p>
  </article>`,
};
