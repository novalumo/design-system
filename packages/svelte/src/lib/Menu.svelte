<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { bindMenu, cx } from '@novalumo/ui-core';

  /** メニュー（浮く面）。上下キーで項目を移る。id と popover="auto" を付けると、popovertarget のボタンで開くメニューになる */
  let { label, glass = true, class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { label: string; glass?: boolean } = $props();
  let el: HTMLDivElement | undefined = $state();
  $effect(() => (el ? bindMenu(el) : undefined));
</script>

<div bind:this={el} role="menu" aria-label={label} class={cx('nv-menu', glass && 'nv-glass', className as string)} {...rest}>{@render children?.()}</div>
