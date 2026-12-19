import type { JSX } from '@solidjs/web';
import { createMemo, omit, onSettled } from 'solid-js';
import { bindToc, cx, tocHTML, type TocItem } from '@novalumo/ui-core';

export type ProseProps = JSX.HTMLAttributes<HTMLDivElement> & {
  /** 文字の大きさ。lg は記事向け（18px） */
  size?: 'md' | 'lg';
};

/** 本文: 中の素の HTML（見出し・段落・リスト・引用・コード・表・画像）を組む。CMS の出力をそのまま入れる */
export function Prose(props: ProseProps) {
  const rest = omit(props, 'size', 'class');
  return <div class={cx('nv-prose', props.size === 'lg' && 'nv-prose--lg', props.class as string)} {...rest} />;
}

export type TocProps = Omit<JSX.HTMLAttributes<HTMLElement>, 'children' | 'title'> & {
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
