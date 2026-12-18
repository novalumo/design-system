<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { paginationItems } from '@novalumo/ui-core';

  type Props = HTMLAttributes<HTMLElement> & {
    current: number;
    total: number;
    /** ページ番号からリンク先を作る */
    href: (page: number) => string;
    label?: string;
    /** 読み上げ用の「n ページ」 */
    pageLabel?: (page: number) => string;
  };
  /** ページ送り。間は「…」にまとめる */
  let { current, total, href, label = 'ページ送り', pageLabel = (p: number) => `${p} ページ`, ...rest }: Props = $props();
</script>

<nav aria-label={label} {...rest}><ol class="nv-pagination">{#each paginationItems(current, total) as item (item.type === 'gap' ? item.key : item.page)}<li>{#if item.type === 'gap'}<span aria-hidden="true">…</span>{:else}<a href={href(item.page)} aria-current={item.current ? 'page' : undefined} aria-label={pageLabel(item.page)}>{item.page}</a>{/if}</li>{/each}</ol></nav>
