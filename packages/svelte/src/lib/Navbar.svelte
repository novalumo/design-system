<script lang="ts">
  import { useMessages } from './locale.js';
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, navbarClass, type NavbarVariant } from '@novalumo/ui-core';

  type Props = HTMLAttributes<HTMLElement> & { label?: string; variant?: NavbarVariant; center?: boolean; glass?: boolean };
  const t = useMessages();
  /** ナビ。variant: floating（浮いた pill、既定）・bar（画面幅の帯）・plain（面なし）。center でリンクを真ん中に置く */
  let { label = t.main, variant = 'floating', center = false, glass, class: className, children, ...rest }: Props = $props();
</script>

<nav aria-label={label} class={cx(navbarClass({ variant, center, glass }), className as string)} {...rest}>{@render children?.()}</nav>
