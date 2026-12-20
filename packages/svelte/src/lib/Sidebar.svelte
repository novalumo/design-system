<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';
  import { useMessages } from './locale.js';

  const t = useMessages();
  /** App sidebar: the main navigation column of an app on wide screens (on phones, use IconNav variant="bottom"). label names the landmark */
  let { label = t.main, class: className, children, ...rest }: HTMLAttributes<HTMLElement> & { label?: string } = $props();
</script>

<nav class={cx('nv-sidebar', className as string)} aria-label={label} {...rest}>{@render children?.()}</nav>
