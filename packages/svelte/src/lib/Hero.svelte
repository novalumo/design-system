<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, dotClass, heroClass, type DotTone, type HeroAlign } from '@novalumo/ui-core';

  /**
   * ヒーロー: ラベル（点＋ことば）・h1・補足文。children はそのあとに横に並ぶボタン。
   * 見出しの一部を強めるときは titleSnippet に <span class="nv-gradient-mark"> を混ぜて渡す。decor でまるとドットの飾りを付ける
   */
  let {
    title,
    titleSnippet,
    eyebrow,
    tone = 'mint',
    lead,
    align = 'start',
    decor = false,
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
  } = $props();
</script>

<section class={cx(heroClass({ align, decor }), className as string)} {...rest}><div class="nv-hero__text">{#if eyebrow != null}<span class="nv-tag"><span class={dotClass(tone)} aria-hidden="true"></span>{eyebrow}</span>{/if}<h1 class="nv-heading nv-hero__title">{#if titleSnippet}{@render titleSnippet()}{:else}{title}{/if}</h1>{#if lead != null}<p class="nv-hero__lead">{lead}</p>{/if}</div>{@render children?.()}</section>
