<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, dotClass, type DotTone } from '@novalumo/ui-core';

  /** Page header: label (dot plus words), h1 and lead. children follow the lead (a search field and so on) */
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
