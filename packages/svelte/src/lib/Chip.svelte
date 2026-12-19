<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** Filter chip (a toggle button). selected sets aria-pressed */
  let { selected, class: className, children, ...rest }: HTMLButtonAttributes & { selected?: boolean } = $props();
</script>

<button type="button" class={cx('nv-chip', className as string)} aria-pressed={selected === undefined ? undefined : selected ? 'true' : 'false'} {...rest}>{@render children?.()}</button>
