<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** Pinned to the bottom of the sidebar (the account menu and so on) */
  let { class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> = $props();
</script>

<div class={cx('nv-sidebar__footer', className as string)} {...rest}>{@render children?.()}</div>
