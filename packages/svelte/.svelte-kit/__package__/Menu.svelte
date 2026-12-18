<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** メニュー（浮く面） */
  let { label, glass = true, class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { label: string; glass?: boolean } = $props();
</script>

<div role="menu" aria-label={label} class={cx('nv-menu', glass && 'nv-glass', className as string)} {...rest}>{@render children?.()}</div>
