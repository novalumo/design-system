<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { bindMenu, cx } from '@novalumo/ui-core';

  /** Menu (a floating surface). Up and Down move between items. With an id and popover="auto", a popovertarget button opens it. showLabel also shows the label as a small heading */
  let { label, showLabel = false, glass = true, class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { label: string; showLabel?: boolean; glass?: boolean } = $props();
  let el: HTMLDivElement | undefined = $state();
  $effect(() => (el ? bindMenu(el) : undefined));
</script>

<div bind:this={el} role="menu" aria-label={label} class={cx('nv-menu', glass && 'nv-glass', className as string)} {...rest}>{#if showLabel}<p class="nv-menu__label" aria-hidden="true">{label}</p>{/if}{@render children?.()}</div>
