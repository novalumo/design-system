import type { Meta, StoryObj } from '@storybook/html-vite';
import { icon } from '../lib/icons.ts';

const meta = {
  title: '部品/案内',
  parameters: {
    docs: {
      description: {
        component:
          'ページ上部の告知は 1 行の帯（nv-notice）、操作の結果や注意はアラート（nv-alert）、一時的な知らせはトースト（nv-toast）。役割を分けて、同じ情報を重ねて出しません。',
      },
    },
  },
} satisfies Meta;

export default meta;

type NoticeArgs = { text: string; more: string; tone: '' | 'warning' | 'mint' };

export const 帯: StoryObj<NoticeArgs> = {
  render: (a) =>
    `<a class="nv-notice" href="#"><span class="nv-dot${a.tone ? ` nv-dot--${a.tone}` : ''}" aria-hidden="true"></span><span>${a.text}</span><span class="nv-notice__more">${a.more}</span></a>`,
  args: { text: '年末年始は 12 月 29 日から 1 月 4 日までお休みします。', more: '詳しく', tone: 'warning' },
  argTypes: {
    text: { name: '文言' },
    more: { name: 'リンクの文言' },
    tone: { name: '点の色', control: 'inline-radio', options: ['', 'warning', 'mint'] },
  },
};

type AlertArgs = { variant: 'info' | 'success' | 'warning' | 'danger'; title: string; body: string };

const alertIcon: Record<AlertArgs['variant'], string> = { info: icon.info, success: icon.check, warning: icon.info, danger: icon.bang };
const alertRole: Record<AlertArgs['variant'], string> = { info: 'note', success: 'status', warning: 'note', danger: 'alert' };

export const アラート: StoryObj<AlertArgs> = {
  render: (a) =>
    `<div class="nv-alert${a.variant !== 'info' ? ` nv-alert--${a.variant}` : ''}" role="${alertRole[a.variant]}" style="max-width:480px">${alertIcon[a.variant]}<p class="nv-alert__title">${a.title}</p><span>${a.body}</span></div>`,
  args: { variant: 'success', title: '送信しました', body: '2 営業日以内に担当からご連絡します。' },
  argTypes: {
    variant: {
      name: '種類',
      control: 'inline-radio',
      options: ['info', 'success', 'warning', 'danger'],
      description: '色だけでなくアイコンと見出しでも種類を伝える',
    },
    title: { name: '見出し' },
    body: { name: '本文' },
  },
};

export const アラートの一覧: StoryObj = {
  render: () => `<div style="display:grid;gap:12px;max-width:480px">
    <div class="nv-alert" role="note">${icon.info}<p class="nv-alert__title">メンテナンスのお知らせ</p><span>12 月 20 日 2:00〜4:00 は一部の機能が使えません。</span></div>
    <div class="nv-alert nv-alert--success" role="status">${icon.check}<p class="nv-alert__title">送信しました</p><span>2 営業日以内に担当からご連絡します。</span></div>
    <div class="nv-alert nv-alert--warning" role="note">${icon.info}<p class="nv-alert__title">あと 1 項目で完了です</p><span>予備のメールアドレスを登録すると、復旧が早くなります。</span></div>
    <div class="nv-alert nv-alert--danger" role="alert">${icon.bang}<p class="nv-alert__title">支払いに失敗しました</p><span>カードの有効期限を確認して、もう一度お試しください。</span></div>
  </div>`,
};

type ToastArgs = { text: string };

export const トースト: StoryObj<ToastArgs> = {
  render: (a) => `<div style="padding:32px;border-radius:24px;background:var(--nv-brand-gradient)">
    <div class="nv-toast nv-glass" role="status">${icon.check}${a.text}</div>
  </div>`,
  args: { text: '保存しました' },
  argTypes: { text: { name: '文言' } },
  parameters: { docs: { description: { story: 'すりガラスの面。置き場所に `role="status"`（急ぎのものは `role="alert"`）を付けます。' } } },
};

export const トーストを重ねる: StoryObj = {
  render: () => `<div style="height:320px">
    <div class="nv-toasts nv-toasts--top-end" role="region" aria-label="お知らせ" aria-live="polite">
      <div class="nv-toast nv-toast--success nv-glass" role="status">${icon.check}保存しました</div>
      <div class="nv-toast nv-toast--danger nv-toast--titled nv-glass" role="alert">${icon.bang}<div class="nv-toast__text"><p class="nv-toast__title">保存できませんでした</p><span>もう一度お試しください。</span></div></div>
    </div>
  </div>`,
  parameters: {
    docs: {
      description: {
        story: '`nv-toasts` は画面の端に固定します（下・上・上の右・下の右）。最初からページに置いておき、そこにトーストを足します。',
      },
    },
  },
};

export const アラートの1文: StoryObj = {
  render: () =>
    `<div class="nv-alert nv-alert--warning" role="note" style="max-width:480px">${icon.info}<span>オフラインです。つながったら保存します。</span></div>`,
};
