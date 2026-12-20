<script setup lang="ts">
import { useMessages } from './locale.ts';
import { navbarClass, type NavbarVariant } from '@novalumo/ui-core';

/** Navbar. variant: floating (a floating pill, the default), bar (a full-width band), plain (no surface) or corporate (a taller full-width band with underlined links). center centres the links */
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
