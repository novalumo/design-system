<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { cx, sliderPercent } from '@novalumo/ui-core';

  type Props = Omit<HTMLInputAttributes, 'type' | 'value' | 'min' | 'max'> & { value?: number; min?: number; max?: number };
  /** Slider (<input type="range">). bind:value passes the value. Name it with aria-label or an outer <label> */
  let { value = $bindable(50), min = 0, max = 100, class: className, ...rest }: Props = $props();
  const pct = $derived(sliderPercent(value, min, max));
</script>

<input type="range" class={cx('nv-slider', className as string)} {min} {max} bind:value style="--_pct: {pct}%" {...rest} />
