<script lang="ts">
  import { useMessages } from './locale.js';
  import type { HTMLAttributes } from 'svelte/elements';
  import { clampPercent, cx } from '@novalumo/ui-core';

  type Props = HTMLAttributes<HTMLSpanElement> & {
    /** 0〜100 */
    value: number;
    /** 読み上げ用の説明。省略すると「72 パーセント」 */
    label?: string;
  };
  const t = useMessages();
  /** 進み具合の輪。数値は中の文字でも示す（children で差し替えられる） */
  let { value, label, class: className, style, children, ...rest }: Props = $props();
  const v = $derived(clampPercent(value));
</script>

<span class={cx('nv-ring', className as string)} style={[`--value: ${v}`, style].filter(Boolean).join('; ')} role="img" aria-label={label ?? t.percent(v)} {...rest}>{#if children}{@render children()}{:else}{v}%{/if}</span>
