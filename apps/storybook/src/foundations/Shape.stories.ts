import type { Meta, StoryObj } from '@storybook/html-vite';
import { controlSize, radius, shadow, space } from '@novalumo/design-tokens';

const meta = {
  title: '基本/形と余白',
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        component: '操作部品は丸ごと角を取った pill、面は 32px、面の中の面は 24px。フラットが基本で、影は浮く面にだけ使います。',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const label = (text: string): string => `<code style="font-size:12px;color:var(--nv-color-fg-muted)">${text}</code>`;

export const 角丸: Story = {
  render: () =>
    `<div style="display:flex;flex-wrap:wrap;gap:20px">${Object.entries(radius)
      .map(
        ([k, v]) => `<div style="display:grid;gap:8px;justify-items:center">
          <div style="width:96px;height:96px;border-radius:var(--nv-radius-${k});background:var(--nv-color-tint-sky)"></div>${label(`${k} ${v}`)}
        </div>`,
      )
      .join('')}</div>`,
};

export const 余白: Story = {
  render: () =>
    `<div style="display:grid;gap:8px">${Object.entries(space)
      .filter(([k]) => k !== '0')
      .map(
        ([
          k,
          v,
        ]) => `<div style="display:grid;grid-template-columns:120px auto;align-items:center;gap:12px">${label(`space-${k.replace('.', '_')} ${v}`)}
          <div style="height:12px;width:${v};border-radius:6px;background:var(--nv-color-surface-inverse)"></div></div>`,
      )
      .join('')}</div>`,
};

export const 操作部品の高さ: Story = {
  render: () =>
    `<div style="display:flex;align-items:flex-end;gap:16px">${Object.entries(controlSize)
      .map(
        ([k, v]) =>
          `<div style="display:grid;gap:8px;justify-items:center"><div style="height:${v};width:120px;border-radius:9999px;background:var(--nv-color-tint-mint)"></div>${label(`${k} ${v}`)}</div>`,
      )
      .join('')}</div>
    <p style="margin:16px 0 0;font-size:14px;color:var(--nv-color-fg-muted)">押せる大きさは最小 32px（WCAG 2.5.8 の 24px より広く）、主な操作は 44px 以上です。</p>`,
};

export const 影: Story = {
  render: () =>
    `<div style="display:flex;gap:24px;padding:24px">${Object.keys(shadow)
      .map(
        (k) =>
          `<div style="display:grid;gap:12px;justify-items:center"><div style="width:140px;height:96px;border-radius:24px;background:var(--nv-color-surface);box-shadow:var(--nv-shadow-${k})"></div>${label(k)}</div>`,
      )
      .join('')}</div>`,
};
