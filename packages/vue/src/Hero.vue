<script setup lang="ts">
import { dotClass, heroClass, type DotTone, type HeroAlign } from '@novalumo/ui-core';

/**
 * Hero: label (dot plus words), h1 and lead. The slot holds the buttons that follow, side by side.
 * To emphasise part of the heading, pass the title slot with a <span class="nv-gradient-mark">. decor adds the circle-and-dot decoration
 */
withDefaults(
  defineProps<{ title?: string; eyebrow?: string; tone?: DotTone; lead?: string; align?: HeroAlign; decor?: boolean; cover?: boolean }>(),
  {
    tone: 'mint',
    align: 'start',
    decor: false,
    cover: false,
  },
);
</script>

<template>
  <section :class="heroClass({ align, decor, cover })">
    <div class="nv-hero__text">
      <span v-if="eyebrow != null" class="nv-tag"><span :class="dotClass(tone)" aria-hidden="true" />{{ eyebrow }}</span>
      <h1 class="nv-heading nv-hero__title"><slot name="title">{{ title }}</slot></h1>
      <p v-if="lead != null" class="nv-hero__lead">{{ lead }}</p>
    </div>
    <slot />
  </section>
</template>
