<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cardClass, cx, type ArrowVariant, type CardTone } from '@novalumo/ui-core';
  import Arrow from './Arrow.svelte';

  type Props = HTMLAttributes<HTMLElement> & {
    tone?: CardTone;
    /** 外側の要素。既定は article */
    as?: 'article' | 'section' | 'div' | 'li';
    /** 右下に丸い矢印を出す（カード全体をリンクにするとき） */
    arrow?: boolean | ArrowVariant;
  };
  /** 色面のカード。区切りは色で付け、枠と影は付けない */
  let { tone = '', as = 'article', arrow = false, class: className, children, ...rest }: Props = $props();
  const arrowVariant = $derived<ArrowVariant>(arrow === true ? (tone === 'ink' ? '' : 'ink') : arrow || '');
</script>

<svelte:element this={as} class={cx(cardClass(tone), className as string)} {...rest}>{@render children?.()}{#if arrow}<Arrow variant={arrowVariant} />{/if}</svelte:element>
