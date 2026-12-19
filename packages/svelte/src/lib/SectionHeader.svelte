<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** Section header: heading and lead. children are actions on the right (a “See all” Button and so on). level is the heading level (2 by default) */
  let {
    title,
    level = 2,
    lead,
    class: className,
    children,
    ...rest
  }: Omit<HTMLAttributes<HTMLDivElement>, 'title'> & { title: string; level?: 2 | 3; lead?: string } = $props();
</script>

<div class={cx('nv-section-header', className as string)} {...rest}><div class="nv-section-header__text"><svelte:element this={level === 3 ? 'h3' : 'h2'} class="nv-heading nv-section-header__title">{title}</svelte:element>{#if lead != null}<p class="nv-section-header__lead">{lead}</p>{/if}</div>{@render children?.()}</div>
