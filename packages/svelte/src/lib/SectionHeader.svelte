<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** セクションの見出し: 見出し・補足文。children は右に寄せる操作（「すべて見る」の Button など）。level は見出しの段（既定は 2） */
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
