import type { Meta, StoryObj } from '@storybook/html-vite';
import { arrow, icon } from '../lib/icons.ts';
import { el, wireSwitches, wireTabs } from '../lib/dom.ts';

const meta = {
  title: '組み合わせ/画面の例',
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: {
      description: {
        component: '部品を実際の画面に組んだ例です。色面で区切るので、枠線や影を足さなくてもまとまります。文言・日付・数字は見本用です。',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

/** Screen frame (a large white surface): a place for samples, not a library component */
const screen = (body: string, max = 560): string =>
  `<div style="display:grid;gap:20px;align-content:start;max-width:${max}px;padding:24px;border-radius:36px;background:var(--nv-color-surface)">${body}</div>`;

export const サービス紹介: Story = {
  render: () =>
    screen(
      `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px">
        ${[
          ['mint', 'Web サイト制作', '企画・デザインから公開まで。更新しやすい仕組みで納品します。'],
          ['sky', 'システム開発', '業務に合わせた Web システムを、小さく始めて育てます。'],
          ['peach', '保守・運用', '監視・更新・改善を、公開後も同じチームが続けます。'],
        ]
          .map(
            ([tone, t, d]) =>
              `<article class="nv-card nv-card--${tone}" style="min-height:220px"><h3 class="nv-card__title"><a class="nv-card__link" href="#">${t}</a></h3><p class="nv-card__text">${d}</p>${arrow('ink')}</article>`,
          )
          .join('')}
      </div>
      <ol class="nv-steps" style="padding:8px"><li><span><strong>ご相談</strong></span></li><li><span><strong>ご提案</strong></span></li><li><span><strong>制作</strong></span></li><li><span><strong>公開・運用</strong></span></li></ol>`,
      1040,
    ),
};

export const お知らせ一覧: Story = {
  render: () => {
    const root = el(
      screen(`<a class="nv-notice" href="#"><span class="nv-dot nv-dot--warning" aria-hidden="true"></span><span>年末年始は 12 月 29 日から 1 月 4 日までお休みします。</span><span class="nv-notice__more">詳しく</span></a>
      <div><div class="nv-tabs" role="tablist" aria-label="カテゴリ">
        <button class="nv-tab" role="tab" aria-selected="true" type="button">すべて</button>
        <button class="nv-tab" role="tab" aria-selected="false" type="button" tabindex="-1">リリース</button>
        <button class="nv-tab" role="tab" aria-selected="false" type="button" tabindex="-1">メディア</button>
      </div></div>
      <ul class="nv-list">
        <li><a class="nv-list__row" href="#"><span class="nv-meta"><time datetime="2026-12-18">2026.12.18</time><span class="nv-tag"><span class="nv-dot" aria-hidden="true"></span>お知らせ</span></span><span class="nv-list__title">年末年始の休業期間について</span>${arrow()}</a></li>
        <li><a class="nv-list__row" href="#"><span class="nv-meta"><time datetime="2026-12-10">2026.12.10</time><span class="nv-tag"><span class="nv-dot nv-dot--mint" aria-hidden="true"></span>リリース</span></span><span class="nv-list__title">新しいお問い合わせフォームを公開しました</span>${arrow()}</a></li>
        <li><a class="nv-list__row" href="#"><span class="nv-meta"><time datetime="2026-11-28">2026.11.28</time><span class="nv-tag"><span class="nv-dot nv-dot--warning" aria-hidden="true"></span>メディア</span></span><span class="nv-list__title">地域 DX の取り組みが紹介されました</span>${arrow()}</a></li>
      </ul>
      <nav aria-label="お知らせのページ送り"><ol class="nv-pagination"><li><a href="#" aria-current="page" aria-label="1 ページ">1</a></li><li><a href="#" aria-label="2 ページ">2</a></li><li><a href="#" aria-label="3 ページ">3</a></li></ol></nav>`),
    );
    wireTabs(root);
    return root;
  },
};

export const お問い合わせフォーム: Story = {
  render: () =>
    screen(`<ol class="nv-steps"><li aria-current="step"><span>入力</span></li><li><span>確認</span></li><li><span>完了</span></li></ol>
    <form style="display:grid;gap:18px" onsubmit="event.preventDefault()">
      <fieldset style="border:0;margin:0;padding:0;display:grid;gap:10px">
        <legend class="nv-field__label" style="padding:0;margin-bottom:6px">ご相談の種類</legend>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px">
          <label class="nv-choice"><input class="nv-visually-hidden" type="radio" name="kind" checked><strong>制作のご相談</strong><span>Web サイト・システム</span></label>
          <label class="nv-choice"><input class="nv-visually-hidden" type="radio" name="kind"><strong>その他</strong><span>採用・取材など</span></label>
        </div>
      </fieldset>
      <div class="nv-field"><label class="nv-field__label" for="f-name">お名前<span class="nv-field__required">必須</span></label><input class="nv-input" id="f-name" autocomplete="name" required></div>
      <div class="nv-field"><label class="nv-field__label" for="f-mail">メールアドレス<span class="nv-field__required">必須</span></label><input class="nv-input" id="f-mail" type="email" autocomplete="email" required value="hello@" aria-invalid="true" aria-describedby="f-mail-e"><span class="nv-field__error" id="f-mail-e">${icon.bang}「@」のあとにドメインを入力してください（例: example.com）</span></div>
      <div class="nv-field"><label class="nv-field__label" for="f-body">ご相談の内容</label><textarea class="nv-input" id="f-body" aria-describedby="f-body-h"></textarea><span class="nv-field__hint" id="f-body-h">決まっていない部分は空欄のままで大丈夫です。</span></div>
      <label class="nv-check"><input type="checkbox"><span><a class="nv-link" href="#">プライバシーポリシー</a>に同意する</span></label>
      <div><button class="nv-button nv-button--lg" type="submit">確認へ進む${arrow()}</button></div>
    </form>`),
};

export const アカウントのセキュリティ: Story = {
  render: () => {
    const setting = (title: string, sub: string, control: string, id = ''): string =>
      `<div style="display:flex;align-items:center;gap:14px;padding:14px 4px;border-top:1px solid var(--nv-color-border)"><div style="flex:1"><strong style="display:block;font-size:15px"${id ? ` id="${id}"` : ''}>${title}</strong><span style="font-size:13px;color:var(--nv-color-fg-muted)">${sub}</span></div>${control}</div>`;
    const root = el(
      screen(`<div class="nv-card nv-card--mint">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:16px">
          <div style="display:flex;align-items:center;gap:14px"><span class="nv-avatar nv-avatar--ink" style="--_size:52px">K</span><div><strong style="display:block">Kento</strong><span class="nv-card__text">hello@example.com</span></div></div>
          <span class="nv-ring" style="--value:75;--_hole:var(--nv-color-tint-mint)" role="img" aria-label="安全性の設定 4 項目中 3 項目が完了">3/4</span>
        </div>
      </div>
      <div style="margin-top:-14px">
        ${setting('パスキー', 'この端末を含む 2 台で使えます', '<span class="nv-tag"><span class="nv-dot nv-dot--success" aria-hidden="true"></span>設定済み</span>')}
        ${setting('2 段階認証', '認証アプリのコードを使います', '<button class="nv-switch" type="button" role="switch" aria-checked="true" aria-labelledby="s-2fa"></button>', 's-2fa')}
        ${setting('ログインの通知', '新しい端末からのログインをメールで知らせます', '<button class="nv-switch" type="button" role="switch" aria-checked="false" aria-labelledby="s-notify"></button>', 's-notify')}
        ${setting('予備のメールアドレス', 'ログインできないときの連絡先', '<button class="nv-button nv-button--sm nv-button--outline" type="button">登録する</button>')}
      </div>
      <div class="nv-alert nv-alert--warning" role="note">${icon.info}<p class="nv-alert__title">あと 1 項目で完了です</p><span>予備のメールアドレスを登録すると、復旧が早くなります。</span></div>`),
    );
    wireSwitches(root);
    return root;
  },
};

export const よくある質問と相談: Story = {
  render:
    () => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:20px;max-width:1040px;padding:20px;border-radius:36px;background:var(--nv-color-surface-muted)">
    <div>
      <details class="nv-accordion" open><summary>見積りは無料ですか？</summary><div>はい、無料です。内容をうかがってから、数日でお出しします。</div></details>
      <details class="nv-accordion"><summary>遠方でも依頼できますか？</summary><div>オンラインでの打ち合わせに対応しています。</div></details>
      <details class="nv-accordion"><summary>公開後の更新もお願いできますか？</summary><div>保守・運用のプランをご用意しています。</div></details>
    </div>
    <div class="nv-card nv-card--ink" style="position:relative;overflow:hidden;isolation:isolate;padding:40px;gap:16px">
      <span aria-hidden="true" style="position:absolute;z-index:-1;right:-70px;top:-90px;width:300px;height:300px;border-radius:50%;background:var(--nv-brand-gradient)"></span>
      <h3 class="nv-heading" style="margin:0;font-size:28px">まずは、気軽にご相談ください</h3>
      <p class="nv-card__text">内容が固まっていなくても大丈夫です。</p>
      <div><a class="nv-button nv-button--lg" href="#" style="--_bg:var(--nv-color-surface);--_fg:var(--nv-color-fg)">相談する${arrow()}</a></div>
    </div>
  </div>`,
};
