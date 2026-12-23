import type { Meta, StoryObj } from '@storybook/html-vite';
import { icon } from '../lib/icons.ts';
import { commandHTML } from '@novalumo/ui-web';
import { el } from '../lib/dom.ts';

const meta = {
  title: '部品/浮く面',
  parameters: {
    docs: {
      description: {
        component:
          'メニュー・ポップオーバー・ダイアログ・トースト・ナビだけが影とすりガラスを持ちます。すりガラスの面の上の文字も 4.5:1 以上を保ち、「透明度を下げる」設定では不透明になります。',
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

export const 開くメニュー: Story = {
  render: () => `<div style="min-height:240px">
    <button class="nv-button nv-button--outline" type="button" popovertarget="account-menu" aria-haspopup="menu">アカウント</button>
    <div class="nv-menu nv-glass" role="menu" aria-label="アカウント" id="account-menu" popover="auto">
      <button class="nv-menu__item" role="menuitem" type="button">プロフィール</button>
      <button class="nv-menu__item" role="menuitem" type="button">セキュリティ</button>
      <div class="nv-menu__sep" role="separator"></div>
      <button class="nv-menu__item" role="menuitem" type="button">ログアウト</button>
    </div>
  </div>`,
  parameters: {
    docs: {
      description: {
        story:
          'メニューに `id` と `popover="auto"` を付け、開くボタンに `popovertarget` を付けます。開くと最初の項目にフォーカスし、上下キーで移ります。外を押す・Esc・項目を選ぶと閉じます。',
      },
    },
  },
};

export const ポップオーバー: Story = {
  render: () => `<div style="min-height:200px">
    <button class="nv-button nv-button--ghost nv-button--icon" type="button" popovertarget="help" aria-label="パスキーとは">?</button>
    <div class="nv-popover nv-glass" id="help" popover="auto">
      <p style="margin:0 0 8px;font-weight:700">パスキーとは</p>
      <p style="margin:0">指紋や顔で、パスワードなしでログインできるしくみです。</p>
    </div>
  </div>`,
  parameters: {
    docs: {
      description: {
        story: 'ネイティブの Popover API を使います。開くボタンの下に置き、下に入らなければ上に出します。外を押す・Esc で閉じます。',
      },
    },
  },
};

type DialogArgs = { title: string; body: string; confirm: string };

export const ダイアログ: StoryObj<DialogArgs> = {
  render: (a) => {
    const root = el(`<div>
      <button class="nv-button" type="button">ダイアログを開く</button>
      <dialog class="nv-dialog nv-glass" role="alertdialog" aria-labelledby="dlg-title">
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
    docs: {
      description: {
        story:
          'ネイティブの `<dialog>` を `showModal()` で開きます。Esc で閉じ、フォーカスは中に閉じ込められます。取り消せない操作の確認は `role="alertdialog"`（部品では `alert`）にします。',
      },
    },
  },
};

export const 閉じるボタンのあるダイアログ: Story = {
  render: () => `<div>
    <button class="nv-button nv-button--outline" type="button" data-nv-dialog-open="dlg-record">記録する</button>
    <dialog id="dlg-record" class="nv-dialog nv-glass" aria-labelledby="dlg-record-title" data-nv-closable>
      <div class="nv-dialog__head"><h2 class="nv-dialog__title" id="dlg-record-title">散歩を記録する</h2><button type="button" class="nv-button nv-button--ghost nv-button--icon nv-dialog__close" aria-label="閉じる" data-nv-dialog-close>${icon.close}</button></div>
      <p style="margin:0">× か背景を押すと閉じます。</p>
    </dialog>
  </div>`,
  parameters: {
    docs: { description: { story: '`data-nv-closable` で背景を押しても閉じます。`aria-busy="true"` の間は、どの方法でも閉じません。' } },
  },
};

export const 全画面のダイアログ: Story = {
  render: () => `<div>
    <button class="nv-button nv-button--outline" type="button" data-nv-dialog-open="dlg-full">運動を始める</button>
    <dialog id="dlg-full" class="nv-dialog nv-dialog--full" aria-labelledby="dlg-full-title">
      <h2 class="nv-dialog__title" id="dlg-full-title">肩を回す</h2>
      <div class="nv-dialog__body"><p style="margin:0;font-size:64px;font-weight:800">0:30</p></div>
      <div class="nv-dialog__actions"><button type="button" class="nv-button" data-nv-dialog-close>終わる</button></div>
    </dialog>
  </div>`,
};

export const コマンドパレット: Story = {
  render: () =>
    el(`<div>
      <button class="nv-button nv-button--outline" type="button" data-nv-dialog-open="sb-cmd">コマンドを開く（Ctrl＋K）</button>
      <dialog id="sb-cmd" class="nv-command nv-glass" aria-label="コマンド" data-nv-hotkey="k">${commandHTML({
        id: 'sb-cmd',
        placeholder: '何をしますか',
        items: [
          { value: 'new', label: '記事を書く', hint: 'N' },
          { value: 'home', label: 'ホーム', group: '移動', keywords: ['top'] },
          { value: 'news', label: 'お知らせ', group: '移動' },
          { value: 'theme', label: '暗い色にする', group: '表示', keywords: ['dark'] },
          { value: 'delete', label: 'すべて削除する', group: '表示', disabled: true },
        ],
      })}</dialog>
    </div>`),
  parameters: {
    docs: {
      description: {
        story:
          '打って絞り込み、上下で移り Enter で選ぶダイアログ。中身は ui-web の `commandHTML` で作れます。`data-nv-hotkey="k"` で Ctrl・⌘＋K でも開きます。選ぶと `nv-change` を出して閉じます。',
      },
    },
  },
};
