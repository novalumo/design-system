<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** Data table. label names the scrolling region; children are the table's rows (thead, tbody). Put nv-table__num on number cells */
  let { label, class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { label: string } = $props();
</script>

<div class={cx('nv-table', className as string)} role="region" aria-label={label} tabindex="0" {...rest}><table>{@render children?.()}</table></div>
