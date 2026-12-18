<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** 浮いた pill のナビ。label は aria-label（既定「メイン」）、glass はすりガラス（既定 true） */
  let { label = 'メイン', glass = true, class: className, children, ...rest }: HTMLAttributes<HTMLElement> & { label?: string; glass?: boolean } = $props();
</script>

<nav aria-label={label} class={cx('nv-navbar', glass && 'nv-glass', className as string)} {...rest}>{@render children?.()}</nav>
