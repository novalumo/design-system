<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, footerClass, footerTheme, type FooterTone, type FooterVariant } from '@novalumo/ui-core';

  type Props = HTMLAttributes<HTMLElement> & {
    variant?: FooterVariant;
    tone?: FooterTone;
    /** Bottom row (copyright and so on) */
    bottom?: Snippet;
  };
  /** Footer. variant: columns, simple or centered; tone: '', muted or ink. Holds FooterBrand and FooterNav */
  let { variant = 'columns', tone = '', bottom, class: className, children, ...rest }: Props = $props();
</script>

<footer class={cx(footerClass(variant, tone), className as string)} data-theme={footerTheme(tone)} {...rest}>{@render children?.()}{#if bottom}<div class="nv-footer__bottom">{@render bottom()}</div>{/if}</footer>
