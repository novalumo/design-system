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

const frame = (id: string, label: string, control: string, hint = ''): string => `<div class="nv-field" style="max-width:360px">
    <label class="nv-field__label" for="${id}">${label}</label>
    ${control}
    ${hint ? `<span class="nv-field__hint" id="${id}-h">${hint}</span>` : ''}
  </div>`;

export const パスワード: Story = {
  render: () =>
    frame(
      'pw',
      'パスワード',
      `<div class="nv-password"><input id="pw" class="nv-input" type="password" autocomplete="current-password"><button type="button" class="nv-password__toggle" aria-label="パスワードを表示" aria-pressed="false" aria-controls="pw">${icon.eye}${icon.eyeOff}</button></div>`,
    ),
  parameters: {
    docs: {
      description: {
        story:
          '目のボタンで表示を切り替えます。ボタンの名前は「パスワードを表示」のまま変えず、表示中かどうかは `aria-pressed` で伝えます。',
      },
    },
  },
};
export const 数値: Story = {
  render: () =>
    frame(
      'qty',
      '人数',
      `<div class="nv-number"><button type="button" class="nv-number__dec" tabindex="-1" aria-label="減らす" aria-controls="qty">${icon.minus}</button><input id="qty" class="nv-input" type="number" min="1" max="20" value="2"><button type="button" class="nv-number__inc" tabindex="-1" aria-label="増やす" aria-controls="qty">${icon.plus}</button></div>`,
    ),
  parameters: {
    docs: {
      description: {
        story:
          'ネイティブの数値の入力欄に増減ボタンを重ねます。ボタンは Tab で止まらず、キーボードでは上下キーで増減します。`min`・`max`・`step` はブラウザーが守ります。',
      },
    },
  },
};
export const ワンタイムコード: Story = {
  render: () =>
    frame(
      'otp',
      '確認コード',
      `<input id="otp" class="nv-input nv-otp" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]*" style="--_len: 6" aria-describedby="otp-h">`,
      'SMS で届いた 6 桁の数字',
    ),
  parameters: {
    docs: {
      description: {
        story:
          '1 つの入力欄に桁ごとの下線を引きます。欄を分けないので、貼り付けと SMS の自動入力（`autocomplete="one-time-code"`）がそのまま効きます。',
      },
    },
  },
};
export const ファイル: Story = {
  render: () =>
    frame('file', '添付ファイル', `<input id="file" class="nv-input" type="file" aria-describedby="file-h">`, 'PDF・画像、10MB まで'),
};

export const カレンダー: Story = {
  render: () =>
    `<div id="sb-cal" class="nv-calendar" role="group" aria-label="予約日" data-nv-value="2026-12-24" data-nv-min="2026-12-03" data-nv-max="2027-03-31"></div>`,
  parameters: {
    docs: {
      description: {
        story:
          '月の表から日を選びます。素の HTML では中身が空の `.nv-calendar` を置くと ui-web が表を描きます。矢印で 1 日・1 週、PageUp・PageDown で 1 か月移り、月をまたぐと月も送ります。選ぶと `nv-change` が出ます。',
      },
    },
  },
};
