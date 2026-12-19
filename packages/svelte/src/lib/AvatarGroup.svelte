<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** Overlapping stack of avatars */
  let { class: className, children, ...rest }: HTMLAttributes<HTMLSpanElement> = $props();
</script>

<span class={cx('nv-avatars', className as string)} {...rest}>{@render children?.()}</span>
