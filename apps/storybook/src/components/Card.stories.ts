import type { Meta, StoryObj } from '@storybook/html-vite';
import { arrow } from '../lib/icons.ts';

type Args = {
  tone: '' | 'mint' | 'sky' | 'peach' | 'muted' | 'outline' | 'ink';
  title: string;
  text: string;
  link: boolean;
};

const card = (a: Args): string => `<article class="nv-card${a.tone ? ` nv-card--${a.tone}` : ''}" style="max-width:320px;min-height:220px">
  <h3 class="nv-card__title">${a.link ? `<a class="nv-card__link" href="#">${a.title}</a>` : a.title}</h3>
  <p class="nv-card__text">${a.text}</p>
  ${a.link ? arrow(a.tone === 'ink' ? '' : 'ink') : ''}
</article>`;

const meta = {
  title: '部品/カード',
  render: card,
  args: { tone: 'mint', title: 'Web サイト制作', text: '企画・デザインから公開まで。更新しやすい仕組みで納品します。', link: true },
  argTypes: {
    tone: {
      name: '面の色',
      control: 'select',
      options: ['', 'mint', 'sky', 'peach', 'muted', 'outline', 'ink'],
      description: '空 = 白い面。色面は枠も影も付けない',
    },
    title: { name: '見出し' },
    text: { name: '本文' },
    link: { name: 'カード全体をリンクにする', description: '見出しの `nv-card__link` が面全体を覆い、右下の矢印が動く' },
  },
  parameters: {
    docs: {
      description: {
        component:
          '枠を持たない色面（ミント・スカイ・ピーチ）か白い面。区切りは色で付け、影は浮く部品（メニュー・ダイアログ・トースト・ナビ）にだけ使います。',
      },
    },
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const ミント: Story = {};
export const スカイ: Story = {
  args: { tone: 'sky', title: 'システム開発', text: '業務に合わせた Web システムを、小さく始めて育てます。' },
};
export const ピーチ: Story = { args: { tone: 'peach', title: '保守・運用', text: '監視・更新・改善を、公開後も同じチームが続けます。' } };
export const 白: Story = { args: { tone: '', link: false } };
export const 墨: Story = { args: { tone: 'ink', title: 'まずは、気軽にご相談ください', text: '内容が固まっていなくても大丈夫です。' } };

export const 記事: StoryObj = {
  render: () => `<article class="nv-card nv-card--sky" style="max-width:380px">
    <div class="nv-card__media"><svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" style="display:block;width:100%;height:100%" aria-hidden="true"><rect width="320" height="180" fill="var(--nv-color-surface)"/><circle cx="110" cy="100" r="78" fill="url(#nv-brand)"/><circle cx="214" cy="66" r="36" fill="var(--nv-color-surface-inverse)"/><circle cx="236" cy="128" r="30" fill="var(--nv-color-tint-peach)"/></svg></div>
    <div class="nv-meta"><span class="nv-tag"><span class="nv-dot" aria-hidden="true"></span>フロントエンド</span><time datetime="2026-12-18">2026.12.18</time><span>8 分で読めます</span></div>
    <h3 class="nv-card__title"><a class="nv-card__link" href="#">Astro・Vue・React・Svelte で同じ見た目を保つ CSS ファーストの部品設計</a></h3>
    <div style="display:flex;align-items:center;justify-content:space-between"><span style="display:flex;align-items:center;gap:10px;font-size:14px;font-weight:700"><span class="nv-avatar" style="--_size:32px">K</span>Kento</span>${arrow('ink')}</div>
  </article>`,
  parameters: {
    controls: { disable: true },
    docs: { description: { story: '画像（nv-card__media）は面の内側に少し余白を残して置きます。' } },
  },
};
