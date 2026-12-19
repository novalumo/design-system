<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { bindPopover, cx } from '@novalumo/ui-core';

  /** Popover. Put popovertarget="the same id" on the opener. An outside click or Esc closes it */
  let { id, glass = true, class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { id: string; glass?: boolean } = $props();
  let el: HTMLDivElement | undefined = $state();
  $effect(() => (el ? bindPopover(el) : undefined));
</script>

<div bind:this={el} {id} popover="auto" class={cx('nv-popover', glass && 'nv-glass', className as string)} {...rest}>{@render children?.()}</div>
