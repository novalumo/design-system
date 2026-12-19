<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, dotClass, type DotTone } from '@novalumo/ui-core';

  /** ページの見出し: ラベル（点＋ことば）・h1・補足文。children は補足のあと（検索欄など） */
  let {
    title,
    eyebrow,
    tone = 'mint',
    lead,
    class: className,
    children,
    ...rest
  }: Omit<HTMLAttributes<HTMLElement>, 'title'> & { title: string; eyebrow?: string; tone?: DotTone; lead?: string } = $props();
</script>

<header class={cx('nv-page-header', className as string)} {...rest}>{#if eyebrow != null}<span class="nv-tag"><span class={dotClass(tone)} aria-hidden="true"></span>{eyebrow}</span>{/if}<h1 class="nv-heading nv-page-header__title">{title}</h1>{#if lead != null}<p class="nv-page-header__lead">{lead}</p>{/if}{@render children?.()}</header>
