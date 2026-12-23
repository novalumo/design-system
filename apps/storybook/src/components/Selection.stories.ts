import type { Meta, StoryObj } from '@storybook/html-vite';
import { icon } from '../lib/icons.ts';
import { treeHTML } from '@novalumo/ui-web';
import { el, wireSwitches } from '../lib/dom.ts';

const meta = {
  title: '部品/選択',
  parameters: {
    docs: {
      description: {
        component:
          'チェックボックス・ラジオ・スイッチ・選択カード。選んだ状態はどれも主色の青に白い印で示し、形（印・つまみの位置・枠の太さ）でも分かるようにしています。',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

type CheckArgs = { label: string; type: 'checkbox' | 'radio'; checked: boolean; disabled: boolean };

export const チェックボックス: StoryObj<CheckArgs> = {
  render: (a) =>
    `<label class="nv-check"><input type="${a.type}"${a.checked ? ' checked' : ''}${a.disabled ? ' disabled' : ''}>${a.label}</label>`,
  args: { label: 'お知らせをメールで受け取る', type: 'checkbox', checked: true, disabled: false },
  argTypes: {
    label: { name: '文言' },
    type: { name: '種類', control: 'inline-radio', options: ['checkbox', 'radio'] },
    checked: { name: '選んだ状態' },
    disabled: { name: '使えない' },
  },
};

export const ラジオ: Story = {
  render: () => `<fieldset style="border:0;margin:0;padding:0;display:flex;gap:20px">
    <legend class="nv-field__label" style="padding:0;margin-bottom:6px">お支払い</legend>
    <label class="nv-check"><input type="radio" name="pay" checked>月払い</label>
    <label class="nv-check"><input type="radio" name="pay">年払い</label>
  </fieldset>`,
};

type SwitchArgs = { label: string; checked: boolean };

export const スイッチ: StoryObj<SwitchArgs> = {
  render: (a) => {
    const root = el(`<div style="display:flex;align-items:center;justify-content:space-between;gap:16px;max-width:320px;font-size:14px">
      <span id="sw-label">${a.label}</span>
      <button class="nv-switch" type="button" role="switch" aria-checked="${a.checked}" aria-labelledby="sw-label"></button>
    </div>`);
    wireSwitches(root);
    return root;
  },
  args: { label: '2 段階認証', checked: true },
  argTypes: { label: { name: '文言' }, checked: { name: 'オン' } },
  parameters: {
    docs: {
      description: {
        story:
          '`<button role="switch" aria-checked>`。押すとすぐ反映される設定に使い、送信が必要なフォームではチェックボックスを使います。',
      },
    },
  },
};

export const 選択カード: Story = {
  render: () => `<fieldset style="border:0;margin:0;padding:0;display:grid;gap:10px;max-width:520px">
    <legend class="nv-field__label" style="padding:0;margin-bottom:6px">ご相談の種類</legend>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px">
      <label class="nv-choice"><input class="nv-visually-hidden" type="radio" name="kind" checked><strong>制作のご相談</strong><span>Web サイト・システム</span></label>
      <label class="nv-choice"><input class="nv-visually-hidden" type="radio" name="kind"><strong>その他</strong><span>採用・取材など</span></label>
    </div>
  </fieldset>`,
  parameters: {
    docs: {
      description: { story: '説明を添えて選ばせたいときのラジオ。`input` は見えないだけで、キーボードと読み上げでそのまま使えます。' },
    },
  },
};

export const アイコンの選択カード: Story = {
  render: () => `<fieldset style="border:0;margin:0;padding:0;max-width:520px">
    <legend class="nv-field__label" style="padding:0;margin-bottom:6px">今いる場所</legend>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px">
      <label class="nv-choice"><input class="nv-visually-hidden" type="radio" name="place" checked><span class="nv-choice__icon" aria-hidden="true">${icon.home}</span><strong>家にいる</strong></label>
      <label class="nv-choice"><input class="nv-visually-hidden" type="radio" name="place"><span class="nv-choice__icon" aria-hidden="true">${icon.globe}</span><strong>外にいる</strong><span>カフェ・移動中など</span></label>
    </div>
  </fieldset>`,
};

export const セグメント: Story = {
  render: () => `<div class="nv-segmented" role="radiogroup" aria-label="表示">
    <label class="nv-segmented__item"><input class="nv-visually-hidden" type="radio" name="view" value="list" checked><span>一覧</span></label>
    <label class="nv-segmented__item"><input class="nv-visually-hidden" type="radio" name="view" value="grid"><span>格子</span></label>
    <label class="nv-segmented__item"><input class="nv-visually-hidden" type="radio" name="view" value="map"><span>地図</span></label>
  </div>`,
  parameters: {
    docs: {
      description: {
        story:
          '短い選択肢から 1 つだけ選ぶ並び。中身は同じ name のラジオなので、矢印キーで選べます。選んだものは浮いた白い面と太字で示します。',
      },
    },
  },
};

export const ツリー: Story = {
  render: () =>
    `<div class="nv-tree" role="tree" aria-label="ファイル" style="max-width:320px">${treeHTML(
      [
        {
          label: 'src',
          children: [
            { label: 'index.ts', value: 'src/index.ts' },
            { label: 'components', children: [{ label: 'Tree.vue', value: 'src/components/Tree.vue' }] },
          ],
        },
        { label: 'docs', children: [{ label: 'README.md', value: 'docs/README.md' }] },
        { label: 'LICENSE', value: 'LICENSE', disabled: true },
      ],
      'src/index.ts',
    )}</div>`,
  parameters: {
    docs: {
      description: {
        story:
          '入れ子の一覧から 1 つを選びます。中身は ui-web の `treeHTML` で作れます。上下で移り、右で開く・子へ、左で閉じる・親へ。葉を選ぶと `nv-change` が出ます。',
      },
    },
  },
};
