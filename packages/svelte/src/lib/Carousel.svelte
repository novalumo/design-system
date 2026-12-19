<script lang="ts">
  import { useMessages } from './locale.js';
  import type { HTMLAttributes } from 'svelte/elements';
  import { bindCarousel, cx } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';

  type Props = HTMLAttributes<HTMLElement> & { label: string; per?: number; prevLabel?: string; nextLabel?: string };
  const t = useMessages();
  /** Carousel. Holds CarouselItems. Never advances on its own (buttons, horizontal scrolling, left/right keys) */
  let { label, per = 3, prevLabel = t.prev, nextLabel = t.next, class: className, style, children, ...rest }: Props = $props();
  let el: HTMLElement | undefined = $state();
  $effect(() => (el ? bindCarousel(el) : undefined));
  const s = $derived([`--_per: ${per}`, typeof style === 'string' ? style : ''].filter(Boolean).join('; '));
</script>

<!-- Give the horizontally scrolling strip a tabindex so the keyboard can move it -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<section bind:this={el} class={cx('nv-carousel', className as string)} aria-roledescription={t.carousel} aria-label={label} style={s} {...rest}><div class="nv-carousel__controls"><button type="button" class="nv-carousel__prev" aria-label={prevLabel}><Icon name="arrow" /></button><button type="button" class="nv-carousel__next" aria-label={nextLabel}><Icon name="arrow" /></button></div><div class="nv-carousel__track" tabindex="0">{@render children?.()}</div></section>
