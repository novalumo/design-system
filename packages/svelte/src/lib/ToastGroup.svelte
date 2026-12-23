<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, toastGroupClass, type ToastPlacement } from '@novalumo/ui-core';
  import { useMessages } from './locale.js';

  const t = useMessages();
  /** Where Toasts stack, fixed to an edge of the screen. Keep it on the page and add Toasts to it, so they are announced. label names the area */
  let { placement, label = t.notifications, class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { placement?: ToastPlacement; label?: string } = $props();
</script>

<div role="region" aria-label={label} aria-live="polite" class={cx(toastGroupClass(placement), className as string)} {...rest}>{@render children?.()}</div>
