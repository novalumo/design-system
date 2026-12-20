import type { Meta, StoryObj } from '@storybook/html-vite';

const meta = {
  title: '部品/スライド',
  parameters: {
    docs: {
      description: {
        component:
          'スライド（nv-slide）・2 段組み（nv-slide__columns）・スライドのフッター（nv-slide__footer）。16:9 の枠で、文字はスライドの幅に合わせて大きさが変わる。',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const footer = (page: number): string =>
  `<footer class="nv-slide__footer"><span>Novalumo 会社説明</span><span class="nv-slide__page"><span aria-hidden="true">${page} / 12</span><span class="nv-visually-hidden">12 枚中 ${page} 枚目</span></span></footer>`;

export const 表紙: Story = {
  render: () => `<section class="nv-slide nv-slide--cover nv-slide--decor" style="max-width:960px">
    <header class="nv-slide__head">
      <span class="nv-tag"><span class="nv-dot nv-dot--mint" aria-hidden="true"></span>2026.12 会社説明会</span>
      <h1 class="nv-heading nv-slide__title">技術で、<span class="nv-gradient-mark">よろこび</span>を。</h1>
      <p class="nv-slide__lead">新しい光で、人を笑顔にするプロダクトをつくる</p>
    </header>
    <div class="nv-slide__body"><p>株式会社ノバルモ</p></div>
  </section>`,
};

export const 章扉: Story = {
  render: () => `<section class="nv-slide nv-slide--section nv-slide--sky" style="max-width:960px">
    <header class="nv-slide__head"><span class="nv-tag"><span class="nv-dot nv-dot--mint" aria-hidden="true"></span>02</span><h2 class="nv-heading nv-slide__title">事業の紹介</h2></header>
    <div class="nv-slide__body"></div>${footer(4)}
  </section>`,
};

export const 本文と2段組み: Story = {
  render: () => `<section class="nv-slide" style="max-width:960px">
    <header class="nv-slide__head"><h2 class="nv-heading nv-slide__title">3 つの事業</h2><p class="nv-slide__lead">企画から運用まで、小さなチームで伴走します。</p></header>
    <div class="nv-slide__body">
      <div class="nv-slide__columns nv-slide__columns--2-1">
        <div><ul><li>自社の Web サービス</li><li>受託開発</li><li>技術支援</li></ul></div>
        <div class="nv-card nv-card--mint"><p class="nv-card__text">2024 年の創業から 30 件以上</p></div>
      </div>
    </div>${footer(5)}
  </section>`,
};

export const 一言: Story = {
  render: () => `<section class="nv-slide nv-slide--statement nv-slide--brand" style="max-width:960px">
    <header class="nv-slide__head"><h2 class="nv-heading nv-slide__title">小さく始めて、長く続ける。</h2></header>
    <div class="nv-slide__body"></div>
  </section>`,
};
