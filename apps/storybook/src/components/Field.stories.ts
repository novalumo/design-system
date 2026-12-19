import type { Meta, StoryObj } from '@storybook/html-vite';
import { icon } from '../lib/icons.ts';

type Args = {
  label: string;
  type: 'text' | 'email' | 'textarea' | 'select';
  placeholder: string;
  value: string;
  required: boolean;
  hint: string;
  error: string;
  disabled: boolean;
};

let n = 0;
const field = (a: Args): string => {
  const id = `f${++n}`;
  const describedBy = [a.error && `${id}-e`, a.hint && `${id}-h`].filter(Boolean).join(' ');
  const attrs = [
    `class="nv-input"`,
    `id="${id}"`,
    a.required && 'required',
    a.disabled && 'disabled',
    a.error && 'aria-invalid="true"',
    describedBy && `aria-describedby="${describedBy}"`,
    a.placeholder && `placeholder="${a.placeholder}"`,
  ]
    .filter(Boolean)
    .join(' ');
  const control =
    a.type === 'textarea'
      ? `<textarea ${attrs}>${a.value}</textarea>`
      : a.type === 'select'
        ? `<select ${attrs}><option>Web サイトの制作</option><option>システム開発</option><option>保守・運用</option></select>`
        : `<input ${attrs} type="${a.type}" value="${a.value}">`;
  return `<div class="nv-field" style="max-width:360px">
    <label class="nv-field__label" for="${id}">${a.label}${a.required ? '<span class="nv-field__required">必須</span>' : ''}</label>
    ${control}
    ${a.error ? `<span class="nv-field__error" id="${id}-e">${icon.bang}${a.error}</span>` : ''}
    ${a.hint ? `<span class="nv-field__hint" id="${id}-h">${a.hint}</span>` : ''}
  </div>`;
};

const meta = {
  title: '部品/入力欄',
  render: field,
  args: {
    label: '会社名',
    type: 'text',
    placeholder: '例: 株式会社サンプル',
    value: '',
    required: true,
    hint: '',
    error: '',
    disabled: false,
  },
  argTypes: {
    label: { name: 'ラベル' },
    type: { name: '種類', control: 'inline-radio', options: ['text', 'email', 'textarea', 'select'] },
    placeholder: { name: '入力例' },
    value: { name: '値' },
    required: { name: '必須' },
    hint: { name: '補足' },
    error: { name: 'エラー', description: '色だけでなく文言とアイコンで伝える。aria-invalid と aria-describedby を付ける' },
    disabled: { name: '使えない' },
  },
  parameters: {
    docs: {
      description: {
        component:
          '1 行の入力欄は pill、複数行は角丸 18px。ラベルは常に見える位置に置き、入力例（placeholder）をラベルの代わりにしません。文字は 16px（iOS のズームを防ぐ）。',
      },
    },
  },
} satisfies Meta<Args>;

export default meta;
type Story = StoryObj<Args>;

export const 基本: Story = {};
export const エラー: Story = {
  args: {
    label: 'メールアドレス',
    type: 'email',
    value: 'hello@',
    required: false,
    placeholder: '',
    error: '「@」のあとにドメインを入力してください（例: example.com）',
  },
};
export const 複数行: Story = {
  args: { label: 'ご相談の内容', type: 'textarea', required: false, placeholder: '', hint: '決まっていない部分は空欄のままで大丈夫です。' },
};
export const 選択: Story = { args: { label: 'ご相談の内容', type: 'select', required: false, placeholder: '' } };
export const 使えない: Story = { args: { value: '株式会社サンプル', disabled: true, required: false } };
