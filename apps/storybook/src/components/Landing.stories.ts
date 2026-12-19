import type { Meta, StoryObj } from '@storybook/html-vite';
import { arrow } from '../lib/icons.ts';

const meta = {
  title: '部品/ヒーローと CTA',
  parameters: {
    docs: {
      description: {
        component: 'ヒーロー（nv-hero）・CTA の帯（nv-cta）・特長（nv-feature / nv-feature-grid）・フォームの組み方（nv-form）。',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const icon = (d: string): string =>
  `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${d}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /></svg>`;

export const ヒーロー: Story = {
  render: () => `<section class="nv-hero nv-hero--decor" style="padding-inline:32px">
    <div class="nv-hero__text">
      <span class="nv-tag"><span class="nv-dot nv-dot--mint" aria-hidden="true"></span>Novalumo</span>
      <h1 class="nv-heading nv-hero__title">技術で、<span class="nv-gradient-mark">よろこび</span>を。</h1>
      <p class="nv-hero__lead">新しい光で、人を笑顔にするプロダクトをつくっています。</p>
    </div>
    <a class="nv-button" href="#">相談する<span class="nv-arrow">${arrow()}</span></a>
    <a class="nv-button nv-button--outline" href="#">事業を見る</a>
  </section>`,
};

export const CTA_の帯: Story = {
  render: () => `<section class="nv-cta">
    <div class="nv-cta__text"><h2 class="nv-heading nv-cta__title">まずはお気軽にご相談ください</h2><p class="nv-cta__lead">企画の段階でも大丈夫です。</p></div>
    <a class="nv-button" href="#">お問い合わせ</a>
  </section>`,
};

export const 特長: Story = {
  render: () => `<div class="nv-feature-grid">
    <div class="nv-feature"><span class="nv-feature__icon">${icon('M4.5 11 12 4.5l7.5 6.5v8.5h-5v-5h-5v5h-5z')}</span><h3 class="nv-heading nv-feature__title">Web サービス</h3><div class="nv-feature__text">自社の Web サービスを企画・開発・運営しています。</div></div>
    <div class="nv-feature"><span class="nv-feature__icon nv-feature__icon--mint">${icon('M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM5 20a7 7 0 0 1 14 0')}</span><h3 class="nv-heading nv-feature__title">受託開発</h3><div class="nv-feature__text">要件定義から運用までお手伝いします。</div></div>
    <div class="nv-feature"><span class="nv-feature__icon nv-feature__icon--sky">${icon('M10.5 17.5a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4.5-4.5')}</span><h3 class="nv-heading nv-feature__title">技術支援</h3><div class="nv-feature__text">チームの一員として支えます。</div></div>
  </div>`,
};

export const フォーム: Story = {
  render: () => `<form class="nv-form" style="max-width:640px">
    <div class="nv-form__row">
      <div class="nv-field"><label class="nv-field__label" for="f-name">お名前<span class="nv-field__required">必須</span></label><input id="f-name" class="nv-input" required></div>
      <div class="nv-field"><label class="nv-field__label" for="f-company">会社名</label><input id="f-company" class="nv-input"></div>
    </div>
    <div class="nv-field"><label class="nv-field__label" for="f-message">お問い合わせ内容</label><textarea id="f-message" class="nv-input"></textarea></div>
    <div class="nv-form__actions"><button type="submit" class="nv-button">送信する</button></div>
  </form>`,
};
