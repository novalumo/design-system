<script setup lang="ts">
import { dotClass, type DotTone } from '@novalumo/ui-core';

/** Section header: label (dot plus words), heading and lead. The slot holds actions on the right (a “See all” Button and so on). level is the heading level (2 by default) */
withDefaults(defineProps<{ title: string; level?: 2 | 3; lead?: string; eyebrow?: string; tone?: DotTone }>(), {
  level: 2,
  tone: 'mint',
});
</script>

<template>
  <div class="nv-section-header">
    <div class="nv-section-header__text">
      <span v-if="eyebrow != null" class="nv-tag"><span :class="dotClass(tone)" aria-hidden="true"></span>{{ eyebrow }}</span>
      <component :is="level === 3 ? 'h3' : 'h2'" class="nv-heading nv-section-header__title">{{ title }}</component>
      <p v-if="lead != null" class="nv-section-header__lead">{{ lead }}</p>
    </div>
    <slot />
  </div>
</template>
