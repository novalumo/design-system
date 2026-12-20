<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, slideClass, slideLevel, type SlideLayout, type SlideTone } from '@novalumo/ui-core';

  type Props = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
    title?: string;
    eyebrow?: string;
    lead?: string;
    layout?: SlideLayout;
    tone?: SlideTone;
    decor?: boolean;
    /** Title level. Defaults to 1 on the cover and 2 elsewhere */
    level?: 1 | 2 | 3;
  };
  /**
   * Slide: a 16:9 frame with a label (dot plus words), title and lead, then the body (children).
   * layout chooses the arrangement, tone the background and decor adds the circle-and-dot decoration
   */
  let { title, eyebrow, lead, layout = 'content', tone = '', decor = false, level, class: className, children, ...rest }: Props = $props();
</script>

<section class={cx(slideClass({ layout, tone, decor }), className as string)} {...rest}>{#if title != null || eyebrow != null || lead != null}<header class="nv-slide__head">{#if eyebrow != null}<span class="nv-tag"><span class="nv-dot nv-dot--mint" aria-hidden="true"></span>{eyebrow}</span>{/if}{#if title != null}<svelte:element this={`h${level ?? slideLevel(layout)}`} class="nv-heading nv-slide__title">{title}</svelte:element>{/if}{#if lead != null}<p class="nv-slide__lead">{lead}</p>{/if}</header>{/if}<div class="nv-slide__body">{@render children?.()}</div></section>
