import type { JSX } from '@solidjs/web';
import { createMemo, omit, onSettled } from 'solid-js';
import { bindToc, cx, tocHTML, type TocItem } from '@novalumo/ui-core';

export type ProseProps = JSX.HTMLAttributes<HTMLDivElement> & {
  /** Text size. lg is for articles (18px) */
  size?: 'md' | 'lg';
};

/** Prose: typesets the plain HTML inside (headings, paragraphs, lists, quotes, code, tables, images). Put CMS output in as is */
export function Prose(props: ProseProps) {
  const rest = omit(props, 'size', 'class');
  return <div class={cx('nv-prose', props.size === 'lg' && 'nv-prose--lg', props.class as string)} {...rest} />;
}

export type TocProps = Omit<JSX.HTMLAttributes<HTMLElement>, 'children' | 'title'> & {
  items: TocItem[];
  /** Name of the nav */
  label: string;
  /** Visible title */
  title?: string;
  /** Make it collapsible (for placing before the content on narrow screens) */
  collapsible?: boolean;
  /** With collapsible, start open. Defaults to true */
  open?: boolean;
};

/** Table of contents: links to headings on the page. The current heading follows scrolling with aria-current. core draws the contents */
export function Toc(props: TocProps) {
  const rest = omit(props, 'items', 'label', 'title', 'collapsible', 'open', 'class');
  let el: HTMLElement | undefined;
  const html = createMemo(() =>
    tocHTML(props.items, { label: props.label, title: props.title, collapsible: props.collapsible, open: props.open }),
  );
  onSettled(() => {
    if (el) return bindToc(el);
  });
  return <nav ref={(d) => (el = d)} class={cx('nv-toc', props.class as string)} aria-label={props.label} {...rest} innerHTML={html()} />;
}
