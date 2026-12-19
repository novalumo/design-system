<script lang="ts">
  import { useMessages } from './locale.js';
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  const t = useMessages();
  /** The footer's link columns (LinkGroups) */
  let { label = t.footer, class: className, children, ...rest }: HTMLAttributes<HTMLElement> & { label?: string } = $props();
</script>

<nav aria-label={label} class={cx('nv-footer__nav', className as string)} {...rest}>{@render children?.()}</nav>
