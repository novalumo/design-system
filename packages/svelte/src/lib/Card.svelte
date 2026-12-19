<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cardClass, cx, type ArrowVariant, type CardTone } from '@novalumo/ui-core';
  import Arrow from './Arrow.svelte';

  type Props = HTMLAttributes<HTMLElement> & {
    tone?: CardTone;
    /** Outer element. Defaults to article */
    as?: 'article' | 'section' | 'div' | 'li';
    /** Shows a round arrow at the bottom right (when the whole card is a link) */
    arrow?: boolean | ArrowVariant;
  };
  /** Colour-surface card, separated by colour with no border or shadow */
  let { tone = '', as = 'article', arrow = false, class: className, children, ...rest }: Props = $props();
  const arrowVariant = $derived<ArrowVariant>(arrow === true ? (tone === 'ink' ? '' : 'ink') : arrow || '');
</script>

<svelte:element this={as} class={cx(cardClass(tone), className as string)} {...rest}>{@render children?.()}{#if arrow}<Arrow variant={arrowVariant} />{/if}</svelte:element>
