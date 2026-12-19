import type { Meta, StoryObj } from '@storybook/html-vite';
import { arrow, icon } from '../lib/icons.ts';
import { cx } from '../lib/dom.ts';

type Args = {
  label: string;
  variant: 'primary' | 'tint' | 'outline' | 'ghost' | 'danger';
  size: 'sm' | 'md' | 'lg';
  arrow: boolean;
  block: boolean;
  disabled: boolean;
};

const button = (a: Args): string =>
  `<button type="button" class="${cx(
    'nv-button',
    a.variant !== 'primary' && `nv-button--${a.variant}`,
    a.size !== 'md' && `nv-button--${a.size}`,
    a.block && 'nv-button--block',
  )}"${a.disabled ? ' disabled' : ''}>${a.label}${a.arrow ? arrow() : ''}</button>`;

const meta = {
  title: '部品/ボタン',
  render: button,
  args: { label: '相談する', variant: 'primary', size: 'md', arrow: false, block: false, disabled: false },
  argTypes: {
    label: { name: '文言' },
    variant: {
      name: '種類',
      control: 'inline-radio',
      options: ['primary', 'tint', 'outline', 'ghost', 'danger'],
      description: 'primary（墨）は 1 画面に 1 つ。並べるときは outline / ghost を添える',
    },
    size: { name: '大きさ', control: 'inline-radio', options: ['sm', 'md', 'lg'], description: 'sm 32 / md 44 / lg 52px' },
    arrow: { name: '丸い矢印', description: '「進む」操作（次の画面へ・送信へ）にだけ付ける' },
    block: { name: '幅いっぱい' },
    disabled: { name: '使えない' },
  },
  parameters: {
    docs: {
      description: {
        component:
          '丸ごと角を取った pill。主ボタンは墨色（ダークでは白）で、グラデーションではなく形で目立たせます。`<a>` にも同じクラスを付けられます。',
      },
    },
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const 基本: Story = {};
export const 進む: Story = { args: { label: '確認へ進む', arrow: true, size: 'lg' } };
export const 淡い色: Story = { args: { label: '事例を見る', variant: 'tint', arrow: true } };
export const 枠だけ: Story = { args: { label: 'キャンセル', variant: 'outline' } };
export const 文字だけ: Story = { args: { label: 'あとで', variant: 'ghost' } };
export const 削除: Story = { args: { label: '削除する', variant: 'danger' } };
export const 使えない: Story = { args: { label: '送信中…', disabled: true } };

export const 並べる: Story = {
  render: () => `<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">
    <button class="nv-button nv-button--sm" type="button">小 32</button>
    <button class="nv-button" type="button">中 44</button>
    <button class="nv-button nv-button--lg" type="button">大 52</button>
    <button class="nv-button nv-button--outline" type="button">キャンセル</button>
    <button class="nv-button" type="button">保存する</button>
  </div>`,
  parameters: { controls: { disable: true } },
};

export const アイコンだけ: Story = {
  render: () => `<div style="display:flex;gap:10px">
    <button class="nv-button nv-button--outline nv-button--icon" type="button" aria-label="次へ">${icon.arrow}</button>
    <button class="nv-button nv-button--icon" type="button" aria-label="追加">${icon.plus}</button>
  </div>`,
  parameters: {
    controls: { disable: true },
    docs: { description: { story: '名前は `aria-label` で付けます。' } },
  },
};

export const ツールバー: Story = {
  render: () => `<div role="toolbar" aria-label="書式" class="nv-toolbar">
    <button class="nv-button nv-button--ghost" type="button" aria-pressed="true">太字</button>
    <button class="nv-button nv-button--ghost" type="button" aria-pressed="false">斜体</button>
    <div role="separator" aria-orientation="vertical" class="nv-toolbar__sep"></div>
    <button class="nv-button nv-button--ghost" type="button">リンク</button>
    <button class="nv-button nv-button--ghost" type="button">元に戻す</button>
  </div>`,
  parameters: {
    controls: { disable: true },
    docs: { description: { story: 'ui-web かフレームワークの部品を読み込むと、中を左右キーで移れます。' } },
  },
};
