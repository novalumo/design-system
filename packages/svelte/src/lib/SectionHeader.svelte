<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, dotClass, type DotTone } from '@novalumo/ui-core';

  /** Section header: label (dot plus words), heading and lead. children are actions on the right (a “See all” Button and so on). level is the heading level (2 by default) */
  let {
    title,
    level = 2,
    lead,
    eyebrow,
    tone = 'mint',
    class: className,
    children,
    ...rest
  }: Omit<HTMLAttributes<HTMLDivElement>, 'title'> & { title: string; level?: 2 | 3; lead?: string; eyebrow?: string; tone?: DotTone } = $props();
</script>

<div class={cx('nv-section-header', className as string)} {...rest}><div class="nv-section-header__text">{#if eyebrow != null}<span class="nv-tag"><span class={dotClass(tone)} aria-hidden="true"></span>{eyebrow}</span>{/if}<svelte:element this={level === 3 ? 'h3' : 'h2'} class="nv-heading nv-section-header__title">{title}</svelte:element>{#if lead != null}<p class="nv-section-header__lead">{lead}</p>{/if}</div>{@render children?.()}</div>
