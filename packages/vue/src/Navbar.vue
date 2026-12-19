<script setup lang="ts">
import { useMessages } from './locale.ts';
import { navbarClass, type NavbarVariant } from '@novalumo/ui-core';

/** ナビ。variant: floating（浮いた pill、既定）・bar（画面幅の帯）・plain（面なし）。center でリンクを真ん中に置く */
const props = withDefaults(defineProps<{ label?: string; variant?: NavbarVariant; center?: boolean; glass?: boolean }>(), {
  label: () => useMessages().main,
  variant: 'floating',
  center: false,
  glass: undefined,
});
</script>

<template>
  <nav :aria-label="label" :class="navbarClass({ variant: props.variant, center: props.center, glass: props.glass })"><slot /></nav>
</template>
