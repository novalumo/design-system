<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';

  /** Search field (with a magnifier), placed inside <form role="search">. bind:value passes the value */
  let { label, value = $bindable(), class: className, ...rest }: Omit<HTMLInputAttributes, 'type'> & { label?: string } = $props();
</script>

<div class={cx('nv-search', className as string)}><Icon name="search" /><input type="search" class="nv-input" aria-label={label} bind:value {...rest} /></div>
