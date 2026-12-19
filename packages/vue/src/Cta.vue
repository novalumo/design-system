<script setup lang="ts">
import { ctaClass, type CtaTone } from '@novalumo/ui-core';

/** CTA band: heading and lead. The slot holds buttons on the right (below when narrow). Without tone, the brand gradient */
withDefaults(defineProps<{ title: string; lead?: string; level?: 2 | 3; tone?: CtaTone }>(), { level: 2, tone: '' });
</script>

<template>
  <section :class="ctaClass(tone)">
    <div class="nv-cta__text">
      <component :is="level === 3 ? 'h3' : 'h2'" class="nv-heading nv-cta__title">{{ title }}</component>
      <p v-if="lead != null" class="nv-cta__lead">{{ lead }}</p>
    </div>
    <slot />
  </section>
</template>
