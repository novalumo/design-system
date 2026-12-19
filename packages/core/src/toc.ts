/**
 * Table of contents (links to headings on the page). core builds the inner HTML, and every framework puts the same markup in the outer nav.
 * bindToc marks the current heading with aria-current="location" as the page scrolls
 */

export type TocItem = {
  /** Heading id (href becomes #id) */
  id: string;
  label: string;
  /** Heading level (2 for h2). Items deeper than the shallowest level are indented */
  depth?: number;
};

export type TocOptions = {
  /** Name of the nav. With collapsible and no title, also the disclosure's title */
  label: string;
  /** Visible title */
  title?: string;
  /** Make it collapsible (nv-accordion), for placing before the content on narrow screens */
  collapsible?: boolean;
  /** With collapsible, start open. Defaults to true */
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
