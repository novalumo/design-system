/**
 * 目次（ページ内の見出しへのリンク）。中身の HTML は core が作り、どのフレームワークも同じものを外側の nav に入れる。
 * いまの見出しは bindToc がスクロールに合わせて aria-current="location" で示す
 */

export type TocItem = {
  /** 見出しの id（href は #id になる） */
  id: string;
  label: string;
  /** 見出しの段（h2 なら 2）。いちばん浅い段より深い項目は字下げする */
  depth?: number;
};

export type TocOptions = {
  /** nav の名前。collapsible で title がないときは開け閉めの題にも使う */
  label: string;
  /** 目に見える題 */
  title?: string;
  /** 開け閉めできる形（nv-accordion）にする。狭い画面で本文の前に置く向け */
  collapsible?: boolean;
  /** collapsible のとき最初に開いておく。既定は true */
  open?: boolean;
};

const esc = (s: string): string => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export const tocHTML = (items: TocItem[], { label, title, collapsible = false, open = true }: TocOptions): string => {
  const base = Math.min(...items.map((i) => i.depth ?? 2));
  const links = items
    .map(
      (i) =>
        `<li><a class="nv-toc__link${(i.depth ?? 2) > base ? ' nv-toc__link--sub' : ''}" href="#${esc(i.id)}">${esc(i.label)}</a></li>`,
    )
    .join('');
  const list = `<ol class="nv-toc__list">${links}</ol>`;
  if (collapsible) {
    return `<details class="nv-accordion"${open ? ' open' : ''}><summary>${esc(title ?? label)}</summary>${list}</details>`;
  }
  return `${title ? `<p class="nv-toc__title">${esc(title)}</p>` : ''}${list}`;
};
