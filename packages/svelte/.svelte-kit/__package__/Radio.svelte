<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** ラジオ。同じ name で束ね、まとまりは <fieldset> と <legend> で名前を付ける。bind:group で値を受け渡す */
  let { label, class: className, group = $bindable(), ...rest }: Omit<HTMLInputAttributes, 'type'> & { label: string; group?: unknown } = $props();
</script>

<label class={cx('nv-check', className as string)}><input type="radio" bind:group {...rest} /><span>{label}</span></label>
