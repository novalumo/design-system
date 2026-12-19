<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** One segment (a native radio). bind:group passes the value */
  let { label, class: className, group = $bindable(), ...rest }: Omit<HTMLInputAttributes, 'type'> & { label: string; group?: unknown } = $props();
</script>

<label class={cx('nv-segmented__item', className as string)}><input class="nv-visually-hidden" type="radio" bind:group {...rest} /><span>{label}</span></label>
