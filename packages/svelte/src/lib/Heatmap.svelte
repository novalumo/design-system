<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, heatmapHTML, type HeatmapItem } from '@novalumo/ui-core';

  type Props = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
    /** One square each, in reading order. level is 0–4 (heatmapLevel works it out from a goal) */
    items: HeatmapItem[];
    label: string;
    /** Headings above the squares (weekdays). Their number sets the number of columns, 7 by default */
    columns?: string[];
  };
  /** Heatmap: how much there was on each day, darker with more. core draws the contents */
  let { items, label, columns, class: className, style, ...rest }: Props = $props();
</script>

<!-- The contents are HTML built by core (core escapes the text) -->
<div role="group" aria-label={label} class={cx('nv-heatmap', className as string)} style={[`--_cols: ${columns?.length || 7}`, style].filter(Boolean).join('; ')} {...rest}>{@html heatmapHTML(items, columns)}</div>
