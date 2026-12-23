<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, sidebarClass } from '@novalumo/ui-core';
  import { useMessages } from './locale.js';

  const t = useMessages();
  /** App sidebar: the main navigation column of an app on wide screens (on phones, use fixed or IconNav variant="bottom"). label names the landmark; fixed keeps it at the left edge of the screen, and at the top on narrow screens */
  let { label = t.main, fixed = false, class: className, children, ...rest }: HTMLAttributes<HTMLElement> & { label?: string; fixed?: boolean } = $props();
</script>

<nav class={cx(sidebarClass(fixed), className as string)} aria-label={label} {...rest}>{@render children?.()}</nav>
