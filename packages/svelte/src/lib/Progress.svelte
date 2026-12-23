<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { clampPercent, cx, progressClass, type ProgressSize, type ProgressTone } from '@novalumo/ui-core';

  type Props = HTMLAttributes<HTMLDivElement> & {
    value?: number;
    label: string;
    /** State colour. Say the state in label or in text next to the bar too */
    tone?: ProgressTone;
    size?: ProgressSize;
  };
  /** Progress bar. Without value (0–100), a moving band */
  let { value, label, tone, size, class: className, ...rest }: Props = $props();
  const v = $derived(value === undefined ? undefined : clampPercent(value));
</script>

{#if v === undefined}<div role="progressbar" aria-label={label} class={cx(progressClass({ tone, size, indeterminate: true }), className as string)} {...rest}></div>{:else}<div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={v} class={cx(progressClass({ tone, size }), className as string)} style="--value: {v}" {...rest}></div>{/if}
