<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { bindToc, cx, tocHTML, type TocItem } from '@novalumo/ui-core';

  type Props = Omit<HTMLAttributes<HTMLElement>, 'children' | 'title'> & {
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
  let { items, label, title, collapsible = false, open = true, class: className, ...rest }: Props = $props();
  const html = $derived(tocHTML(items, { label, title, collapsible, open }));
  let el: HTMLElement | undefined = $state();
  $effect(() => (el ? bindToc(el) : undefined));
</script>

<!-- 中身は core が作る HTML（ことばは core がエスケープする） -->
<nav bind:this={el} class={cx('nv-toc', className as string)} aria-label={label} {...rest}>{@html html}</nav>
