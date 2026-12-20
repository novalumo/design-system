'use client';

import { useEffect, useMemo, useRef, type HTMLAttributes } from 'react';
import { bindToc, cx, tocHTML, type TocItem } from '@novalumo/ui-core';

export type ProseProps = HTMLAttributes<HTMLDivElement> & {
  /** Text size. lg is for articles (18px) */
  size?: 'md' | 'lg';
};

/** Prose: typesets the plain HTML inside (headings, paragraphs, lists, quotes, code, tables, images). Put CMS output in as is */
export function Prose({ size = 'md', className, ...rest }: ProseProps) {
  return <div className={cx('nv-prose', size === 'lg' && 'nv-prose--lg', className)} {...rest} />;
}

export type TocProps = Omit<HTMLAttributes<HTMLElement>, 'children' | 'title'> & {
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
export function Toc({ items, label, title, collapsible, open, className, ...rest }: TocProps) {
  const ref = useRef<HTMLElement>(null);
  const html = useMemo(() => tocHTML(items, { label, title, collapsible, open }), [items, label, title, collapsible, open]);
  useEffect(() => (ref.current ? bindToc(ref.current) : undefined), []);
  return <nav ref={ref} className={cx('nv-toc', className)} aria-label={label} {...rest} dangerouslySetInnerHTML={{ __html: html }} />;
}
