<script setup lang="ts">
import { useMessages } from './locale.ts';
import { computed } from 'vue';
import type { IconNavVariant } from '@novalumo/ui-core';

/** Icon navigation. variant: bottom (a bar floating at the bottom) or rail (a vertical column on the left). Holds 3–5 IconNavLinks; content above the rail goes in the lead slot */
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
