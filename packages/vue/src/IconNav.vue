<script setup lang="ts">
import { useMessages } from './locale.ts';
import { computed } from 'vue';
import type { IconNavVariant } from '@novalumo/ui-core';

/** アイコン付きのナビ。variant: bottom（画面下に浮くバー）・rail（画面左の縦の列）。中に IconNavLink を 3〜5 個。rail の上に置くものは lead の slot */
const props = withDefaults(defineProps<{ label?: string; variant?: IconNavVariant; glass?: boolean }>(), {
  label: () => useMessages().main,
  variant: 'bottom',
  glass: undefined,
});
const isGlass = computed(() => props.glass ?? props.variant === 'bottom');
</script>

<template>
  <nav :aria-label="label" :class="['nv-iconnav', `nv-iconnav--${variant}`, isGlass && 'nv-glass']">
    <slot name="lead" />
    <ul>
      <slot />
    </ul>
  </nav>
</template>
