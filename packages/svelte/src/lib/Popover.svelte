<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { bindPopover, cx } from '@novalumo/ui-core';

  /** ポップオーバー。開くボタンに popovertarget="同じ id" を付ける。外を押す・Esc で閉じる */
  let { id, glass = true, class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { id: string; glass?: boolean } = $props();
  let el: HTMLDivElement | undefined = $state();
  $effect(() => (el ? bindPopover(el) : undefined));
</script>

<div bind:this={el} {id} popover="auto" class={cx('nv-popover', glass && 'nv-glass', className as string)} {...rest}>{@render children?.()}</div>
