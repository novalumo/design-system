<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** ナビの右端のボタン類 */
  let { class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> = $props();
</script>

<div class={cx('nv-navbar__actions', className as string)} {...rest}>{@render children?.()}</div>
