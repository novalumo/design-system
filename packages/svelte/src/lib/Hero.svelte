<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, dotClass, heroClass, type DotTone, type HeroAlign } from '@novalumo/ui-core';

  /**
   * Hero: label (dot plus words), h1 and lead. children are the buttons that follow, side by side.
   * To emphasise part of the heading, pass titleSnippet with a <span class="nv-gradient-mark">. decor adds the circle-and-dot decoration
   */
  let {
    title,
    titleSnippet,
    eyebrow,
    tone = 'mint',
    lead,
    align = 'start',
    decor = false,
    cover = false,
    class: className,
    children,
    ...rest
  }: Omit<HTMLAttributes<HTMLElement>, 'title'> & {
    title?: string;
    titleSnippet?: Snippet;
    eyebrow?: string;
    tone?: DotTone;
    lead?: string;
    align?: HeroAlign;
    decor?: boolean;
    /** The image (in a .nv-hero__media child) fills the hero edge to edge; add data-theme="dark" */
    cover?: boolean;
  } = $props();
</script>

<section class={cx(heroClass({ align, decor, cover }), className as string)} {...rest}><div class="nv-hero__text">{#if eyebrow != null}<span class="nv-tag"><span class={dotClass(tone)} aria-hidden="true"></span>{eyebrow}</span>{/if}<h1 class="nv-heading nv-hero__title">{#if titleSnippet}{@render titleSnippet()}{:else}{title}{/if}</h1>{#if lead != null}<p class="nv-hero__lead">{lead}</p>{/if}</div>{@render children?.()}</section>
