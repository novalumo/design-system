<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** Checkbox. bind:checked passes the value */
  let { label, class: className, checked = $bindable(), ...rest }: Omit<HTMLInputAttributes, 'type'> & { label: string } = $props();
</script>

<label class={cx('nv-check', className as string)}><input type="checkbox" bind:checked {...rest} /><span>{label}</span></label>
