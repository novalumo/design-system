<script lang="ts">
  import { arrowClass, cx, type ArrowVariant } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';

  /** 丸い矢印。「進む」操作にだけ付ける */
  let { variant = '', class: className }: { variant?: ArrowVariant; class?: string } = $props();
</script>

<span class={cx(arrowClass(variant), className)}><Icon name="arrow" /></span>
