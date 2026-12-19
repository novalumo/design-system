<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { clampPercent, cx } from '@novalumo/ui-core';

  /** Progress bar. Without value (0–100), a moving band */
  let { value, label, class: className, ...rest }: HTMLAttributes<HTMLDivElement> & { value?: number; label: string } = $props();
  const v = $derived(value === undefined ? undefined : clampPercent(value));
</script>

{#if v === undefined}<div role="progressbar" aria-label={label} class={cx('nv-progress nv-progress--indeterminate', className as string)} {...rest}></div>{:else}<div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={v} class={cx('nv-progress', className as string)} style="--value: {v}" {...rest}></div>{/if}
