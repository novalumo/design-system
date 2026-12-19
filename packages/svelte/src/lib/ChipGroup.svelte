<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** チップの並び */
  let { label, class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { label: string } = $props();
</script>

<div role="group" aria-label={label} class={cx('nv-chips', className as string)} {...rest}>{@render children?.()}</div>
