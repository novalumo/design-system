<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, slideColumnsClass, type SlideColumnsRatio } from '@novalumo/ui-core';

  /** Two columns on a slide. Each child is a column; ratio sets their widths (1:1 by default) */
  let { ratio = '1:1', class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { ratio?: SlideColumnsRatio } = $props();
</script>

<div class={cx(slideColumnsClass(ratio), className as string)} {...rest}>{@render children?.()}</div>
