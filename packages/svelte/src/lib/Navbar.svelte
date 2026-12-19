<script lang="ts">
  import { useMessages } from './locale.js';
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, navbarClass, type NavbarVariant } from '@novalumo/ui-core';

  type Props = HTMLAttributes<HTMLElement> & { label?: string; variant?: NavbarVariant; center?: boolean; glass?: boolean };
  const t = useMessages();
  /** Navbar. variant: floating (a floating pill, the default), bar (a full-width band) or plain (no surface). center centres the links */
  let { label = t.main, variant = 'floating', center = false, glass, class: className, children, ...rest }: Props = $props();
</script>

<nav aria-label={label} class={cx(navbarClass({ variant, center, glass }), className as string)} {...rest}>{@render children?.()}</nav>
