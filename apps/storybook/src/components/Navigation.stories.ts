import type { Meta, StoryObj } from '@storybook/html-vite';
import { arrow } from '../lib/icons.ts';
import { el, wireTabs } from '../lib/dom.ts';
import { logo } from '../lib/logo.ts';

const meta = {
  title: '部品/移動',
  parameters: {
    docs: {
      description: {
        component: 'ナビ・タブ・パンくず・ページ送り・手順・一覧・開閉。現在地は色だけでなく、太さ・点・塗りの形でも示します。',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const ナビ: Story = {
  render: () => `<div style="padding:24px;border-radius:32px;background:var(--nv-brand-gradient)">
    <nav class="nv-navbar nv-glass" aria-label="メイン" style="position:static">
      <a href="#" aria-label="Novalumo" style="display:flex;color:inherit;border-radius:8px">${logo()}</a>
      <ul class="nv-navbar__links">
        <li><a class="nv-navbar__link" href="#" aria-current="page">トップ</a></li>
        <li><a class="nv-navbar__link" href="#">サービス</a></li>
        <li><a class="nv-navbar__link" href="#">お知らせ</a></li>
      </ul>
      <a class="nv-button" href="#">お問い合わせ${arrow()}</a>
    </nav>
  </div>`,
  parameters: {
    layout: 'fullscreen',
    docs: { description: { story: '浮いた pill のナビ。すりガラス（`nv-glass`）と組み合わせ、`position: sticky` で上に留まります。' } },
  },
};

export const コーポレート向けのナビとフッター: Story = {
  render: () => `<div>
    <nav class="nv-navbar nv-navbar--corporate nv-glass" aria-label="メイン" style="position:static">
      <a class="nv-navbar__brand" href="#" aria-label="Novalumo">${logo()}</a>
      <ul class="nv-navbar__links">
        <li><a class="nv-navbar__link" href="#" aria-current="page">事業紹介</a></li>
        <li><a class="nv-navbar__link" href="#">制作実績</a></li>
        <li><a class="nv-navbar__link" href="#">会社情報</a></li>
      </ul>
      <div class="nv-navbar__actions"><a class="nv-button nv-button--sm" href="#">お問い合わせ</a></div>
    </nav>
    <div style="height:240px"></div>
    <footer class="nv-footer nv-footer--corporate nv-footer--ink" data-theme="dark">
      <div class="nv-footer__brand"><strong>Novalumo</strong><p>岩手県大船渡市の「新世界創造企業」です。</p></div>
      <nav class="nv-footer__nav" aria-label="フッター">
        <div class="nv-linkgroup"><p class="nv-linkgroup__title">会社について</p><ul class="nv-linkgroup__list"><li><a class="nv-linkgroup__link" href="#"><span>事業紹介</span></a></li><li><a class="nv-linkgroup__link" href="#"><span>会社情報</span></a></li></ul></div>
        <div class="nv-linkgroup"><p class="nv-linkgroup__title">リソース</p><ul class="nv-linkgroup__list"><li><a class="nv-linkgroup__link" href="#"><span>ニュース</span></a></li><li><a class="nv-linkgroup__link" href="#"><span>ブログ</span></a></li></ul></div>
      </nav>
      <div class="nv-footer__bottom"><p>© 2026 Novalumo</p></div>
    </footer>
  </div>`,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story: 'コーポレートサイト向け（`nv-navbar--corporate`・`nv-footer--corporate`）。どちらも全幅で、中身はページの幅にそろえます。',
      },
    },
  },
};

type TabArgs = { labels: string };

export const タブ: StoryObj<TabArgs> = {
  render: (a) => {
    const labels = a.labels
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const root = el(
      `<div><div class="nv-tabs" role="tablist" aria-label="表示の切り替え">${labels
        .map(
          (l, i) =>
            `<button class="nv-tab" role="tab" type="button" aria-selected="${i === 0}"${i === 0 ? '' : ' tabindex="-1"'}>${l}</button>`,
        )
        .join('')}</div></div>`,
    );
    wireTabs(root);
    return root;
  },
  args: { labels: 'すべて, お知らせ, リリース' },
  argTypes: { labels: { name: 'タブ（カンマ区切り）' } },
  parameters: {
    docs: {
      description: {
        story: 'クリックと左右キーで切り替わります。切り替えボタンとして使うときは `aria-pressed` でも同じ見た目になります。',
      },
    },
  },
};

export const パンくず: Story = {
  render: () =>
    `<nav aria-label="パンくず"><ol class="nv-breadcrumb"><li><a class="nv-link" href="#">トップ</a></li><li><a class="nv-link" href="#">お知らせ</a></li><li aria-current="page">年末年始の休業</li></ol></nav>`,
};

type PageArgs = { current: number; total: number };

export const ページ送り: StoryObj<PageArgs> = {
  render: ({ current, total }) => {
    const pages = [...new Set([1, current - 1, current, current + 1, total])].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
    let prev = 0;
    const items = pages
      .map((p) => {
        const gap = p - prev > 1 ? '<li><span aria-hidden="true">…</span></li>' : '';
        prev = p;
        return `${gap}<li><a href="#"${p === current ? ' aria-current="page"' : ''} aria-label="${p} ページ">${p}</a></li>`;
      })
      .join('');
    return `<nav aria-label="ページ送り"><ol class="nv-pagination">${items}</ol></nav>`;
  },
  args: { current: 1, total: 12 },
  argTypes: {
    current: { name: 'いまのページ', control: { type: 'number', min: 1 } },
    total: { name: 'ページ数', control: { type: 'number', min: 1 } },
  },
};

type StepArgs = { current: number };

const steps = [
  ['ご相談', '課題と目的をうかがいます'],
  ['ご提案', '進め方と見積りをお出しします'],
  ['制作', '確認しながら進めます'],
  ['公開・運用', '公開後も改善を続けます'],
] as const;

export const 手順: StoryObj<StepArgs> = {
  render: ({ current }) =>
    `<ol class="nv-steps">${steps
      .map(([t, d], i) => {
        const n = i + 1;
        const state = n < current ? ' data-done' : n === current ? ' aria-current="step"' : '';
        return `<li${state}><span><strong>${t}</strong><br>${d}</span></li>`;
      })
      .join('')}</ol>`,
  args: { current: 3 },
  argTypes: { current: { name: 'いまの手順', control: { type: 'range', min: 1, max: 4, step: 1 } } },
  parameters: {
    docs: { description: { story: '済んだ手順は墨、いまの手順はブランドのグラデーションで塗り、`aria-current="step"` も付けます。' } },
  },
};

export const 一覧: Story = {
  render: () => `<ul class="nv-list" style="max-width:560px">
    <li><a class="nv-list__row" href="#"><span class="nv-meta"><time datetime="2026-12-18">2026.12.18</time><span class="nv-tag"><span class="nv-dot" aria-hidden="true"></span>お知らせ</span></span><span class="nv-list__title">年末年始の休業期間について</span>${arrow()}</a></li>
    <li><a class="nv-list__row" href="#"><span class="nv-meta"><time datetime="2026-12-10">2026.12.10</time><span class="nv-tag"><span class="nv-dot nv-dot--mint" aria-hidden="true"></span>リリース</span></span><span class="nv-list__title">新しいお問い合わせフォームを公開しました</span>${arrow()}</a></li>
    <li><a class="nv-list__row" href="#"><span class="nv-meta"><time datetime="2026-11-28">2026.11.28</time><span class="nv-tag"><span class="nv-dot nv-dot--warning" aria-hidden="true"></span>メディア</span></span><span class="nv-list__title">地域 DX の取り組みが紹介されました</span>${arrow()}</a></li>
  </ul>`,
};

export const タイムライン: Story = {
  render: () => `<ol class="nv-timeline" style="max-width:560px">
    <li class="nv-timeline__item"><span class="nv-dot nv-dot--mint" aria-hidden="true"></span><time class="nv-meta" datetime="2026-12-19">2026.12.19</time><p class="nv-timeline__title">0.6.0 を公開</p><div class="nv-timeline__body">パスワード・数値・OTP・セグメント・コンボボックスを足しました。</div></li>
    <li class="nv-timeline__item"><span class="nv-dot" aria-hidden="true"></span><time class="nv-meta" datetime="2026-12-18">2026.12.18</time><p class="nv-timeline__title">0.1.0 を公開</p><div class="nv-timeline__body"></div></li>
    <li class="nv-timeline__item"><span class="nv-dot nv-dot--muted" aria-hidden="true"></span><p class="nv-timeline__title">次の版</p><div class="nv-timeline__body">日付選択やツリーを予定しています。</div></li>
  </ol>`,
};

export const 開閉: Story = {
  render: () => `<div style="max-width:560px;padding:16px;border-radius:24px;background:var(--nv-color-surface-muted)">
    <details class="nv-accordion" open><summary>見積りは無料ですか？</summary><div>はい、無料です。内容をうかがってから、数日でお出しします。</div></details>
    <details class="nv-accordion"><summary>遠方でも依頼できますか？</summary><div>オンラインでの打ち合わせに対応しています。</div></details>
    <details class="nv-accordion"><summary>公開後の更新もお願いできますか？</summary><div>保守・運用のプランをご用意しています。</div></details>
  </div>`,
  parameters: { docs: { description: { story: '`<details>` と `<summary>` だけで動きます。' } } },
};
