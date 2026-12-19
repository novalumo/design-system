import { useEffect, useMemo, useRef, type HTMLAttributes } from 'react';
import { bindToc, cx, tocHTML, type TocItem } from '@novalumo/ui-core';

export type ProseProps = HTMLAttributes<HTMLDivElement> & {
  /** 文字の大きさ。lg は記事向け（18px） */
  size?: 'md' | 'lg';
};

/** 本文: 中の素の HTML（見出し・段落・リスト・引用・コード・表・画像）を組む。CMS の出力をそのまま入れる */
export function Prose({ size = 'md', className, ...rest }: ProseProps) {
  return <div className={cx('nv-prose', size === 'lg' && 'nv-prose--lg', className)} {...rest} />;
}

export type TocProps = Omit<HTMLAttributes<HTMLElement>, 'children' | 'title'> & {
  items: TocItem[];
  /** nav の名前 */
  label: string;
  /** 目に見える題 */
  title?: string;
  /** 開け閉めできる形にする（狭い画面で本文の前に置く向け） */
  collapsible?: boolean;
  /** collapsible のとき最初に開いておく。既定は true */
  open?: boolean;
};

/** 目次: ページ内の見出しへのリンク。いまの見出しはスクロールに合わせて aria-current で示す。中身は core が描く */
export function Toc({ items, label, title, collapsible, open, className, ...rest }: TocProps) {
  const ref = useRef<HTMLElement>(null);
  const html = useMemo(() => tocHTML(items, { label, title, collapsible, open }), [items, label, title, collapsible, open]);
  useEffect(() => (ref.current ? bindToc(ref.current) : undefined), []);
  return <nav ref={ref} className={cx('nv-toc', className)} aria-label={label} {...rest} dangerouslySetInnerHTML={{ __html: html }} />;
}
