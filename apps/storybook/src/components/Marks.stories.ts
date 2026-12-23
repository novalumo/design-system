import type { Meta, StoryObj } from '@storybook/html-vite';
import { icon } from '../lib/icons.ts';

const meta = {
  title: '部品/しるし',
  parameters: {
    docs: {
      description: {
        component:
          '分類と状態は、点かアイコンにことばを添えたタグだけで示します（塗りのピルや箱は使わない）。塗りの小さな丸は件数と NEW の専用です。',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

type TagArgs = { label: string; tone: '' | 'mint' | 'success' | 'warning' | 'danger' | 'muted' };

export const タグ: StoryObj<TagArgs> = {
  render: (a) =>
    `<span class="nv-tag"><span class="nv-dot${a.tone ? ` nv-dot--${a.tone}` : ''}" aria-hidden="true"></span>${a.label}</span>`,
  args: { label: 'お知らせ', tone: '' },
  argTypes: {
    label: { name: '文言' },
    tone: {
      name: '点の色',
      control: 'select',
      options: ['', 'mint', 'success', 'warning', 'danger', 'muted'],
      description: '空 = スカイ（既定）',
    },
  },
};

export const タグの一覧: Story = {
  render: () => `<div style="display:flex;flex-wrap:wrap;gap:8px 18px">
    <span class="nv-tag"><span class="nv-dot" aria-hidden="true"></span>お知らせ</span>
    <span class="nv-tag"><span class="nv-dot nv-dot--mint" aria-hidden="true"></span>リリース</span>
    <span class="nv-tag"><span class="nv-dot nv-dot--success" aria-hidden="true"></span>公開中</span>
    <span class="nv-tag"><span class="nv-dot nv-dot--warning" aria-hidden="true"></span>期限まで 3 日</span>
    <span class="nv-tag"><span class="nv-dot nv-dot--danger" aria-hidden="true"></span>停止中</span>
    <span class="nv-tag"><span class="nv-dot nv-dot--muted" aria-hidden="true"></span>下書き</span>
  </div>`,
};

export const アイコンつきのタグ: Story = {
  render: () => `<div style="display:flex;flex-wrap:wrap;gap:8px 18px">
    <span class="nv-tag"><span class="nv-tag__icon nv-tag__icon--mint" aria-hidden="true">${icon.building}</span>社内</span>
    <span class="nv-tag"><span class="nv-tag__icon" aria-hidden="true">${icon.info}</span>お知らせ</span>
    <span class="nv-tag"><span class="nv-tag__icon nv-tag__icon--success" aria-hidden="true">${icon.check}</span>完了</span>
    <span class="nv-tag"><span class="nv-tag__icon nv-tag__icon--warning" aria-hidden="true">${icon.bell}</span>確認待ち</span>
    <span class="nv-tag"><span class="nv-tag__icon nv-tag__icon--danger" aria-hidden="true">${icon.bang}</span>停止中</span>
    <span class="nv-tag"><span class="nv-tag__icon nv-tag__icon--muted" aria-hidden="true">${icon.file}</span>下書き</span>
  </div>`,
  parameters: { docs: { description: { story: '1 つだけ目立たせたい印に使います。同じ並びの中で点とアイコンは混ぜません。' } } },
};

type CountArgs = { value: string; brand: boolean };

export const 件数: StoryObj<CountArgs> = {
  render: (a) =>
    `<span style="display:inline-flex;align-items:center;gap:6px;font-size:14px;font-weight:700">未読<span class="nv-count${a.brand ? ' nv-count--brand' : ''}">${a.value}</span></span>`,
  args: { value: '3', brand: false },
  argTypes: { value: { name: '数' }, brand: { name: 'ブランド色', description: 'NEW などの目立たせたい印だけ' } },
};

export const NEW: Story = { render: () => `<span class="nv-count nv-count--brand">NEW</span>` };

type AvatarArgs = { initial: string; tone: '' | 'ink' | 'peach'; size: number };

export const アバター: StoryObj<AvatarArgs> = {
  render: (a) =>
    `<span class="nv-avatar${a.tone ? ` nv-avatar--${a.tone}` : ''}" style="--_size:${a.size}px" role="img" aria-label="${a.initial} さん">${a.initial}</span>`,
  args: { initial: 'K', tone: '', size: 40 },
  argTypes: {
    initial: { name: '頭文字' },
    tone: { name: '色', control: 'inline-radio', options: ['', 'ink', 'peach'], description: '空 = ブランドのグラデーション' },
    size: { name: '大きさ', control: { type: 'range', min: 24, max: 96, step: 4 } },
  },
};

export const アバターを重ねる: Story = {
  render: () =>
    `<span class="nv-avatars" role="img" aria-label="3 人が参加中"><span class="nv-avatar">K</span><span class="nv-avatar nv-avatar--ink">S</span><span class="nv-avatar nv-avatar--peach">M</span></span>`,
};

type RingArgs = { value: number; label: string };

export const 進み具合: StoryObj<RingArgs> = {
  render: (a) =>
    `<span class="nv-ring" style="--value:${a.value}" role="img" aria-label="${a.value} パーセント">${a.label || `${a.value}%`}</span>`,
  args: { value: 72, label: '' },
  argTypes: {
    value: { name: '値（%）', control: { type: 'range', min: 0, max: 100, step: 1 } },
    label: { name: '中の文字', description: '空なら「72%」のように出す。数値は文字でも示す' },
  },
};

type StatArgs = { value: string; unit: string; label: string };

export const 数字: StoryObj<StatArgs> = {
  render: (a) =>
    `<div class="nv-stat"><span class="nv-stat__value">${a.value}<small>${a.unit}</small></span><span class="nv-stat__label">${a.label}</span></div>`,
  args: { value: '99.9', unit: '%', label: '稼働率' },
  argTypes: { value: { name: '数' }, unit: { name: '単位' }, label: { name: 'ラベル' } },
};

export const 数字の補足とアイコン: Story = {
  render: () => `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:32px">
    <div class="nv-stat"><span class="nv-stat__icon" aria-hidden="true">${icon.flame}</span><span class="nv-stat__value">42<small>分</small></span><span class="nv-stat__label">座っていた時間</span><span class="nv-stat__note">先週より 8 分短い</span></div>
    <div class="nv-stat nv-stat--inline"><span class="nv-stat__icon" aria-hidden="true">${icon.flame}</span><span class="nv-stat__value">7</span><span class="nv-visually-hidden">連続日数</span></div>
  </div>`,
};

export const まる: Story = {
  name: '丸い矢印と点',
  render: () => `<div style="display:flex;align-items:center;gap:16px">
    <span class="nv-arrow"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    <span class="nv-arrow nv-arrow--ink"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
    <span class="nv-dot" aria-hidden="true"></span>
    <span class="nv-dot nv-dot--mint" aria-hidden="true"></span>
    <div class="nv-dots" aria-hidden="true"></div>
  </div>`,
  parameters: { docs: { description: { story: 'ロゴの「o」から取った形。飾りとして使うときは `aria-hidden` を付けます。' } } },
};
