<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** セグメントの 1 つ（ネイティブのラジオ）。bind:group で値を受け渡す */
  let { label, class: className, group = $bindable(), ...rest }: Omit<HTMLInputAttributes, 'type'> & { label: string; group?: unknown } = $props();
</script>

<label class={cx('nv-segmented__item', className as string)}><input class="nv-visually-hidden" type="radio" bind:group {...rest} /><span>{label}</span></label>
