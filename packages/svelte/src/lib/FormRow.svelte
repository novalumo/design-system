<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** Puts inputs side by side in one form row (when the container is 32rem or wider) */
  let { class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> = $props();
</script>

<div class={cx('nv-form__row', className as string)} {...rest}>{@render children?.()}</div>
