import type { Meta, StoryObj } from '@storybook/html-vite';
import { el } from '../lib/dom.ts';

const meta = {
  title: '部品/浮く面',
  parameters: {
    docs: {
      description: {
        component:
          'メニュー・ダイアログ・トースト・ナビだけが影とすりガラスを持ちます。すりガラスの面の上の文字も 4.5:1 以上を保ち、「透明度を下げる」設定では不透明になります。',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const メニュー: Story = {
  render: () => `<div style="padding:32px;border-radius:24px;background:var(--nv-brand-gradient)">
    <div class="nv-menu nv-glass" role="menu" aria-label="アカウント" style="max-width:260px">
      <button class="nv-menu__item" role="menuitem" type="button">プロフィール</button>
      <button class="nv-menu__item" role="menuitem" type="button">セキュリティ</button>
      <div class="nv-menu__sep" role="separator"></div>
      <button class="nv-menu__item" role="menuitem" type="button">ログアウト</button>
    </div>
  </div>`,
};

type DialogArgs = { title: string; body: string; confirm: string };

export const ダイアログ: StoryObj<DialogArgs> = {
  render: (a) => {
    const root = el(`<div>
      <button class="nv-button" type="button">ダイアログを開く</button>
      <dialog class="nv-dialog nv-glass" aria-labelledby="dlg-title">
        <h2 class="nv-dialog__title" id="dlg-title">${a.title}</h2>
        <p style="margin:0;color:var(--nv-color-fg-muted);font-size:15px">${a.body}</p>
        <form method="dialog" class="nv-dialog__actions">
          <button class="nv-button nv-button--outline" value="cancel">キャンセル</button>
          <button class="nv-button nv-button--danger" value="ok">${a.confirm}</button>
        </form>
      </dialog>
    </div>`);
    const dialog = root.querySelector('dialog')!;
    root.querySelector('button')!.addEventListener('click', () => dialog.showModal());
    return root;
  },
  args: {
    title: 'このパスキーを削除しますか？',
    body: '削除すると、この端末ではパスワードでログインすることになります。',
    confirm: '削除する',
  },
  argTypes: { title: { name: '見出し' }, body: { name: '本文' }, confirm: { name: '確定ボタン' } },
  parameters: {
    docs: { description: { story: 'ネイティブの `<dialog>` を `showModal()` で開きます。Esc で閉じ、フォーカスは中に閉じ込められます。' } },
  },
};
