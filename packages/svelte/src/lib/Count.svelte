<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { countClass, cx } from '@novalumo/ui-core';

  /** 件数や NEW の小さな塗り。分類には使わない */
  let { brand = false, class: className, children, ...rest }: HTMLAttributes<HTMLSpanElement> & { brand?: boolean } = $props();
</script>

<span class={cx(countClass(brand), className as string)} {...rest}>{@render children?.()}</span>
