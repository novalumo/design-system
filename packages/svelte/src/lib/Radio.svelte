<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** Radio. Group by the same name and name the group with <fieldset> and <legend>. bind:group passes the value */
  let { label, class: className, group = $bindable(), ...rest }: Omit<HTMLInputAttributes, 'type'> & { label: string; group?: unknown } = $props();
</script>

<label class={cx('nv-check', className as string)}><input type="radio" bind:group {...rest} /><span>{label}</span></label>
