<script lang="ts">
  import { useMessages } from './locale.js';
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, slidePageText } from '@novalumo/ui-core';

  type Props = HTMLAttributes<HTMLElement> & {
    /** The deck's name */
    label?: string;
    page?: number;
    total?: number;
    /** What screen readers hear for the number. Defaults to “Slide 3 of 12” */
    pageLabel?: (page: number, total?: number) => string;
  };
  const t = useMessages();
  /** Slide footer: children (a logo and so on), the deck's name and the slide number along the bottom edge */
  let { label, page, total, pageLabel = t.slide, class: className, children, ...rest }: Props = $props();
</script>

<footer class={cx('nv-slide__footer', className as string)} {...rest}>{@render children?.()}{#if label != null}<span>{label}</span>{/if}{#if page != null}<span class="nv-slide__page"><span aria-hidden="true">{slidePageText(page, total)}</span><span class="nv-visually-hidden">{pageLabel(page, total)}</span></span>{/if}</footer>
