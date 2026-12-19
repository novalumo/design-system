<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** A large number and unit, with a label below */
  let { value, unit, label, class: className, ...rest }: HTMLAttributes<HTMLDivElement> & { value: string | number; unit?: string; label: string } = $props();
</script>

<div class={cx('nv-stat', className as string)} {...rest}><span class="nv-stat__value">{value}{#if unit != null}<small>{unit}</small>{/if}</span><span class="nv-stat__label">{label}</span></div>
