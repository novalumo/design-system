<script lang="ts">
  import { arrowClass, cx, type ArrowVariant } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';

  /** Round arrow, only for “go forward” actions */
  let { variant = '', class: className }: { variant?: ArrowVariant; class?: string } = $props();
</script>

<span class={cx(arrowClass(variant), className)}><Icon name="arrow" /></span>
