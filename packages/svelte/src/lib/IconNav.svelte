<script lang="ts">
  import { useMessages } from './locale.js';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, type IconNavVariant } from '@novalumo/ui-core';

  type Props = HTMLAttributes<HTMLElement> & { label?: string; variant?: IconNavVariant; glass?: boolean; lead?: Snippet };
  const t = useMessages();
  /** Icon navigation. variant: bottom (a bar floating at the bottom) or rail (a vertical column on the left). Holds 3–5 IconNavLinks; content above the rail goes in lead */
  let { label = t.main, variant = 'bottom', glass, lead, class: className, children, ...rest }: Props = $props();
  const isGlass = $derived(glass ?? variant === 'bottom');
</script>

<nav aria-label={label} class={cx('nv-iconnav', `nv-iconnav--${variant}`, isGlass && 'nv-glass', className as string)} {...rest}>{@render lead?.()}<ul>{@render children?.()}</ul></nav>
