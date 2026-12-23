<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { barChartHTML, cx, type BarItem } from '@novalumo/ui-core';

  type Props = Omit<HTMLAttributes<HTMLUListElement>, 'children'> & {
    items: BarItem[];
    label: string;
    /** The value of a full bar. Without it, the largest value is */
    max?: number;
  };
  /** Bar chart for a few figures side by side, with every figure written above its bar. core draws the contents */
  let { items, label, max, class: className, ...rest }: Props = $props();
</script>

<!-- The contents are HTML built by core (core escapes the text) -->
<ul aria-label={label} class={cx('nv-bars', className as string)} {...rest}>{@html barChartHTML(items, max)}</ul>
