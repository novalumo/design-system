<script lang="ts">
  import { useMessages } from './locale.js';
  import type { HTMLAttributes } from 'svelte/elements';
  import { clampPercent, cx } from '@novalumo/ui-core';

  type Props = HTMLAttributes<HTMLSpanElement> & {
    /** 0〜100 */
    value: number;
    /** Accessible description. Defaults to “72 percent” */
    label?: string;
  };
  const t = useMessages();
  /** Progress ring. The number is also shown as text inside (replaceable with children) */
  let { value, label, class: className, style, children, ...rest }: Props = $props();
  const v = $derived(clampPercent(value));
</script>

<span class={cx('nv-ring', className as string)} style={[`--value: ${v}`, style].filter(Boolean).join('; ')} role="img" aria-label={label ?? t.percent(v)} {...rest}>{#if children}{@render children()}{:else}{v}%{/if}</span>
