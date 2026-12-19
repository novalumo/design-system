<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { countClass, cx } from '@novalumo/ui-core';

  /** A small fill for a count or NEW. Not for categories */
  let { brand = false, class: className, children, ...rest }: HTMLAttributes<HTMLSpanElement> & { brand?: boolean } = $props();
</script>

<span class={cx(countClass(brand), className as string)} {...rest}>{@render children?.()}</span>
