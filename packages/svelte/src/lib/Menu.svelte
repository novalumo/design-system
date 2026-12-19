<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { bindMenu, cx } from '@novalumo/ui-core';

  /** Menu (a floating surface). Up and Down move between items. With an id and popover="auto", a popovertarget button opens it */
  let { label, glass = true, class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { label: string; glass?: boolean } = $props();
  let el: HTMLDivElement | undefined = $state();
  $effect(() => (el ? bindMenu(el) : undefined));
</script>

<div bind:this={el} role="menu" aria-label={label} class={cx('nv-menu', glass && 'nv-glass', className as string)} {...rest}>{@render children?.()}</div>
