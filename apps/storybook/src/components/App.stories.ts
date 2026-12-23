import type { Meta, StoryObj } from '@storybook/html-vite';
import {
  barChartHTML,
  gaugeAttrs,
  gaugeHTML,
  gaugePercent,
  heatmapHTML,
  heatmapLevel,
  tagListHTML,
  tagSuggestionsHTML,
  type GaugeOptions,
} from '@novalumo/ui-web';
import { icon as icons, type IconName } from '../lib/icons.ts';

const meta = {
  title: '部品/アプリの画面',
  parameters: {
    docs: {
      description: {
        component:
          '項目の一覧（nv-items / nv-item）・空の状態（nv-empty）・タグ入力（nv-taginput）・アプリのサイドバー（nv-sidebar）・メニューの選択項目・ノートの色。',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const icon = (name: IconName): string => icons[name];

const actions = (pressed: boolean) =>
  `<div class="nv-item__actions"><button type="button" class="nv-button nv-button--ghost nv-button--icon" aria-label="お気に入り" aria-pressed="${pressed}">${icon('heart')}</button><button type="button" class="nv-button nv-button--ghost nv-button--icon" aria-label="アーカイブ">${icon('archive')}</button></div>`;

export const 項目の一覧: Story = {
  parameters: {
    docs: {
      description: {
        story: 'ブックマークやファイルなど、利用者が持っているものの行。`href` で行全体がリンクになり、操作のボタンはその上で押せます。',
      },
    },
  },
  render: () => `<div class="nv-card" style="max-width:520px">
    <ul class="nv-items">
      <li class="nv-item"><span class="nv-item__media">${icon('bookmark')}</span><div class="nv-item__body"><p class="nv-item__title"><a class="nv-item__link" href="#">デザイントークンを 1 か所から各プラットフォームへ配る</a></p><p class="nv-meta">example.com · 3日前</p><div class="nv-meta"><span class="nv-tag">design</span><span class="nv-tag">tokens</span></div></div>${actions(false)}</li>
      <li class="nv-item"><span class="nv-item__media">${icon('file')}</span><div class="nv-item__body"><p class="nv-item__title"><a class="nv-item__link" href="#">Storybook で部品の見た目を確かめる</a></p><p class="nv-meta">storybook.js.org · 1週間前</p></div>${actions(true)}</li>
      <li class="nv-item"><span class="nv-item__media">${icon('file')}</span><div class="nv-item__body"><p class="nv-item__title">土鍋で炊くごはん</p><p class="nv-meta">cooking.example · 2026/10/30</p></div><div class="nv-item__actions"><button type="button" class="nv-button nv-button--ghost nv-button--icon" aria-label="並べ替え">${icon('grip')}</button></div></li>
    </ul>
  </div>`,
};

export const 押して終える行: Story = {
  parameters: { docs: { description: { story: 'すること（タスク）の行は `nv-items--cards`。終わった行は印と取り消し線で示します。' } } },
  render: () => `<ul class="nv-items nv-items--cards" style="max-width:520px">
    <li class="nv-item"><span class="nv-item__media">${icon('bulb')}</span><div class="nv-item__body"><p class="nv-item__title"><button type="button" class="nv-item__link">首を回す</button></p></div><span class="nv-item__value">+10</span></li>
    <li class="nv-item nv-item--done"><span class="nv-item__media">${icon('check')}</span><div class="nv-item__body"><p class="nv-item__title"><button type="button" class="nv-item__link">水を飲む<span class="nv-visually-hidden">完了</span></button></p></div><span class="nv-item__value">+5</span></li>
    <li class="nv-item"><span class="nv-item__media">${icon('lock')}</span><div class="nv-item__body"><p class="nv-item__title"><button type="button" class="nv-item__link" disabled>外を歩く</button></p></div><span class="nv-item__value">+10</span></li>
  </ul>`,
};

export const 順位: Story = {
  render: () => `<div class="nv-card" style="max-width:520px"><ol class="nv-items nv-items--ranked">
    <li class="nv-item"><div class="nv-item__body"><p class="nv-item__title">営業部</p></div><span class="nv-item__value">86 点</span></li>
    <li class="nv-item" aria-current="true"><div class="nv-item__body"><p class="nv-item__title">開発部</p></div><span class="nv-item__value">82 点</span></li>
    <li class="nv-item"><div class="nv-item__body"><p class="nv-item__title">サポート部</p></div><span class="nv-item__value">80 点</span></li>
  </ol></div>`,
};

const days = [1, 3, 0, 2, 5, 4, 0, 5, 5, 2, 3, 1, 0, 0, 4, 5, 3, 5, 5, 1, 0].map((n, i) => ({
  label: `12 月 ${i + 1} 日: 5 個中 ${n} 個`,
  level: heatmapLevel(n, 5),
}));

export const ヒートマップ: Story = {
  render: () =>
    `<div role="group" aria-label="12 月に終えたこと" class="nv-heatmap" style="--_cols:7;max-width:320px">${heatmapHTML(days, ['月', '火', '水', '木', '金', '土', '日'])}</div>`,
};

export const 棒グラフ: Story = {
  render: () =>
    `<ul aria-label="歩数" class="nv-bars" style="max-width:360px">${barChartHTML([
      { label: '月', value: 4200, text: '4,200' },
      { label: '火', value: 7420, text: '7,420' },
      { label: '水', value: 5100, text: '5,100' },
      { label: '木', value: 0 },
    ])}</ul>`,
};

const gauge = (o: GaugeOptions, tone = '') => {
  const attrs = Object.entries(gaugeAttrs(o))
    .map(([k, v]) => `${k}="${v}"`)
    .join(' ');
  return `<div ${attrs} class="nv-gauge${tone && ` nv-gauge--${tone}`}" style="--value:${gaugePercent(o.value, o.max)}">${gaugeHTML(o)}</div>`;
};

export const ゲージ: Story = {
  parameters: { docs: { description: { story: '上限に向かって満ちる面。状態は色だけでなく、ことばも変えて伝えます。' } } },
  render: () => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px">
    ${gauge({ label: '座っている時間', value: 25, max: 50, text: '25:00', note: '/ 50:00' })}
    ${gauge({ label: 'そろそろ立つ時間', value: 45, max: 50, text: '45:00', note: '/ 50:00' }, 'warning')}
    ${gauge({ label: '立つ時間です', value: 52, max: 50, text: '52:00', note: '/ 50:00' }, 'danger')}
  </div>`,
};

export const 空の状態: Story = {
  render: () => `<div class="nv-card" style="max-width:520px">
    <div class="nv-empty"><span class="nv-empty__icon" aria-hidden="true">${icon('bookmark')}</span><p class="nv-empty__title">ブックマークはまだありません</p><div class="nv-empty__body"><p>ページを保存するとここに並びます。</p><button type="button" class="nv-button">ブックマークを追加</button></div></div>
  </div>`,
};

const labels = { remove: '{tag} を削除', add: '{tag} を追加' };

export const タグ入力: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Enter かカンマで足し、空の欄で Backspace を押すと最後のタグを消します。IME の変換中の Enter では足しません。変わるたびに `nv-change`（`detail.value`）が出ます。',
      },
    },
  },
  render: () => `<div class="nv-field" style="max-width:420px"><label class="nv-field__label" for="tags">タグ</label>
    <div class="nv-taginput" data-nv-value="design" data-nv-suggestions="react,あとで読む" data-nv-remove="${labels.remove}" data-nv-add="${labels.add}">
      <ul class="nv-taginput__list">${tagListHTML(['design'], labels)}</ul>
      <input id="tags" class="nv-input" placeholder="タグを入力して改行" autocomplete="off">
      <div class="nv-taginput__suggestions" role="group" aria-label="候補">${tagSuggestionsHTML(['design'], ['react', 'あとで読む'], labels)}</div>
    </div>
  </div>`,
};

export const サイドバー: Story = {
  render: () => `<div style="height:520px;display:flex">
    <nav class="nv-sidebar" aria-label="メイン">
      <a class="nv-sidebar__brand" href="#">Keeploft</a>
      <div class="nv-sidebar__section"><p class="nv-sidebar__label">ライブラリ</p><ul class="nv-sidebar__links">
        <li><a class="nv-sidebar__link" href="#" aria-current="page">${icon('bookmark')}すべて</a></li>
        <li><a class="nv-sidebar__link" href="#">${icon('file')}ノート</a></li>
        <li><a class="nv-sidebar__link" href="#">${icon('search')}検索</a></li>
      </ul></div>
      <div class="nv-sidebar__section"><ul class="nv-sidebar__links"><li><a class="nv-sidebar__link" href="#">${icon('download')}インポート</a></li></ul></div>
      <div class="nv-sidebar__footer"><button type="button" class="nv-button nv-button--ghost nv-button--block"><span class="nv-avatar" style="--_size:28px">山</span>山田 花子</button></div>
    </nav>
  </div>`,
};

export const 並べ替えメニュー: Story = {
  render: () => `<div role="menu" aria-label="並べ替え" class="nv-menu nv-glass" style="width:240px">
    <button type="button" role="menuitemradio" aria-checked="true" class="nv-menu__item">新しい順</button>
    <button type="button" role="menuitemradio" aria-checked="false" class="nv-menu__item">タイトル順</button>
    <div role="separator" class="nv-menu__sep"></div>
    <button type="button" role="menuitem" class="nv-menu__item">${icon('sliders')}設定</button>
    <button type="button" role="menuitem" class="nv-menu__item">${icon('logout')}サインアウト</button>
  </div>`,
};

export const ノートの色: Story = {
  parameters: { docs: { description: { story: '利用者が自分のノートやラベルに選ぶ色。状態（成功・警告）には使いません。' } } },
  render: () => `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px">
    ${['', 'red', 'orange', 'yellow', 'green', 'teal', 'blue', 'purple', 'pink']
      .map(
        (t) =>
          `<article class="nv-card${t ? ` nv-card--${t}` : ''}"><h3 class="nv-card__title">${t || 'default'}</h3><p class="nv-card__text">牛乳<br>卵<br>パン</p></article>`,
      )
      .join('')}
  </div>`,
};
