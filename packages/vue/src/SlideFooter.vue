<script setup lang="ts">
import { slidePageText } from '@novalumo/ui-core';
import { useMessages } from './locale.ts';

/**
 * Slide footer: the slot (a logo and so on), the deck's name (label) and the slide number along the bottom edge.
 * The number is shown as “3 / 12” and read out as pageLabel (“Slide 3 of 12” by default)
 */
const props = defineProps<{ label?: string; page?: number; total?: number; pageLabel?: (page: number, total?: number) => string }>();
const t = useMessages();
const spoken = (page: number) => (props.pageLabel ?? t.slide)(page, props.total);
</script>

<template>
  <footer class="nv-slide__footer">
    <slot />
    <span v-if="label != null">{{ label }}</span>
    <span v-if="page != null" class="nv-slide__page"
      ><span aria-hidden="true">{{ slidePageText(page, total) }}</span><span class="nv-visually-hidden">{{ spoken(page) }}</span></span
    >
  </footer>
</template>
