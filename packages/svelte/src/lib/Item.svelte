<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLLiAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /**
   * One row of an ItemList. media is a thumbnail or icon on the left, actions buttons on the right,
   * and children go under the title and meta (tags and so on). href makes the whole row open the link
   */
  let {
    title,
    href,
    meta,
    media,
    actions,
    class: className,
    children,
    ...rest
  }: Omit<HTMLLiAttributes, 'title'> & { title: string; href?: string; meta?: string | Snippet; media?: Snippet; actions?: Snippet } = $props();
</script>

<li class={cx('nv-item', className as string)} {...rest}>{#if media}<span class="nv-item__media">{@render media()}</span>{/if}<div class="nv-item__body"><p class="nv-item__title">{#if href != null}<a class="nv-item__link" {href}>{title}</a>{:else}{title}{/if}</p>{#if meta != null}<p class="nv-meta">{#if typeof meta === 'function'}{@render meta()}{:else}{meta}{/if}</p>{/if}{@render children?.()}</div>{#if actions}<div class="nv-item__actions">{@render actions()}</div>{/if}</li>
