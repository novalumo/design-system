<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** Segmented: a row of short single-choice options. Put Segments inside, grouped by the same bind:group (arrow keys choose) */
  let { label, class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { label: string } = $props();
</script>

<div role="radiogroup" aria-label={label} class={cx('nv-segmented', className as string)} {...rest}>{@render children?.()}</div>
