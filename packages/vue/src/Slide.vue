<script setup lang="ts">
import { computed } from 'vue';
import { slideClass, slideLevel, type SlideLayout, type SlideTone } from '@novalumo/ui-core';

/**
 * Slide: a 16:9 frame with a label (dot plus words), title and lead, then the body (slot).
 * layout chooses the arrangement, tone the background and decor adds the circle-and-dot decoration.
 * The cover's title is an h1 and the others' an h2; level overrides it
 */
const props = withDefaults(
  defineProps<{
    title?: string;
    eyebrow?: string;
    lead?: string;
    layout?: SlideLayout;
    tone?: SlideTone;
    decor?: boolean;
    level?: 1 | 2 | 3;
  }>(),
  { layout: 'content', tone: '', decor: false },
);
const heading = computed(() => `h${props.level ?? slideLevel(props.layout)}`);
</script>

<template>
  <section :class="slideClass({ layout, tone, decor })">
    <header v-if="title != null || eyebrow != null || lead != null" class="nv-slide__head">
      <span v-if="eyebrow != null" class="nv-tag"><span class="nv-dot nv-dot--mint" aria-hidden="true" />{{ eyebrow }}</span>
      <component :is="heading" v-if="title != null" class="nv-heading nv-slide__title">{{ title }}</component>
      <p v-if="lead != null" class="nv-slide__lead">{{ lead }}</p>
    </header>
    <div class="nv-slide__body"><slot /></div>
  </section>
</template>
