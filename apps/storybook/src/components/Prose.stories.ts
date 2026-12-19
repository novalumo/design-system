import type { Meta, StoryObj } from '@storybook/html-vite';

const meta = {
  title: '部品/本文と目次',
  parameters: {
    docs: {
      description: {
        component:
          'CMS が出す素の HTML を組む本文（nv-prose）と、ページ内の目次（nv-toc）。目次はスクロールに合わせていまの見出しを示します。',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const 本文: Story = {
  render: () => `<div class="nv-prose nv-prose--lg" style="max-width:720px">
    <h2 id="s-setup">入れ方<a class="nv-prose__anchor" href="#s-setup" aria-hidden="true" tabindex="-1">#</a></h2>
    <p>パッケージを入れて、<a href="#">はじめに</a> の手順で CSS を読み込みます。インラインの <code>nv-prose</code> はチップになります。</p>
    <ul><li>Tailwind v4 の上に載せる</li><li>Tailwind なしなら standalone.css</li></ul>
    <h3>引用とコード</h3>
    <blockquote><p>引用は斜体にせず、色の面で分けます。</p></blockquote>
    <pre tabindex="0"><code>pnpm add @novalumo/ui-css @novalumo/ui-astro</code></pre>
    <div><table><thead><tr><th>項目</th><th>内容</th></tr></thead><tbody><tr><td>商号</td><td>Novalumo</td></tr><tr><td>事業</td><td>Web サービスの開発・運営</td></tr></tbody></table></div>
    <hr />
    <p>最後の段落。</p>
  </div>`,
};

const items = `<li><a class="nv-toc__link" href="#a">はじめに</a></li>
  <li><a class="nv-toc__link" href="#b" aria-current="location">入れ方</a></li>
  <li><a class="nv-toc__link nv-toc__link--sub" href="#c">Astro の場合</a></li>
  <li><a class="nv-toc__link nv-toc__link--sub" href="#d">React の場合</a></li>
  <li><a class="nv-toc__link" href="#e">まとめ</a></li>`;

export const 目次: Story = {
  render: () => `<div style="display:flex;gap:32px;flex-wrap:wrap;align-items:flex-start">
    <nav class="nv-toc" aria-label="目次" style="width:240px"><p class="nv-toc__title">Contents</p><ol class="nv-toc__list">${items}</ol></nav>
    <nav class="nv-toc" aria-label="開け閉めできる目次" style="width:320px"><details class="nv-accordion" open><summary>Contents</summary><ol class="nv-toc__list">${items}</ol></details></nav>
  </div>`,
};
