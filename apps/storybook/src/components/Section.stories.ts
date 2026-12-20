import type { Meta, StoryObj } from '@storybook/html-vite';
import { arrow } from '../lib/icons.ts';

const meta = {
  title: '部品/見出しと一覧',
  parameters: {
    docs: {
      description: {
        component: 'ページの見出し（nv-page-header）・セクションの見出し（nv-section-header）・項目と内容の一覧（nv-dl）。',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const ページの見出し: Story = {
  render: () => `<header class="nv-page-header">
    <span class="nv-tag"><span class="nv-dot nv-dot--mint" aria-hidden="true"></span>会社情報</span>
    <h1 class="nv-heading nv-page-header__title">Company</h1>
    <p class="nv-page-header__lead">Novalumo は、新しい光で人を笑顔にするプロダクトをつくっています。</p>
  </header>`,
};

export const セクションの見出し: Story = {
  render: () => `<div class="nv-section-header">
    <div class="nv-section-header__text"><span class="nv-tag"><span class="nv-dot nv-dot--mint" aria-hidden="true"></span>News</span><h2 class="nv-heading nv-section-header__title">お知らせ</h2><p class="nv-section-header__lead">新しい順に 3 件を出しています。</p></div>
    <a class="nv-button nv-button--tint" href="#">すべて見る${arrow()}</a>
  </div>`,
};

export const 項目と内容の一覧: Story = {
  render: () => `<dl class="nv-dl" style="max-width:800px">
    <div class="nv-dl__row"><dt class="nv-dl__term">会社名</dt><dd class="nv-dl__desc">ノバルーモ合同会社（Novalumo LLC）</dd></div>
    <div class="nv-dl__row"><dt class="nv-dl__term">設立</dt><dd class="nv-dl__desc">2024年</dd></div>
    <div class="nv-dl__row"><dt class="nv-dl__term">事業内容</dt><dd class="nv-dl__desc">Web サービスの開発・運営、受託開発、技術支援</dd></div>
  </dl>`,
};
