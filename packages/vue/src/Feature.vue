<script setup lang="ts">
import { featureIconClass, type FeatureTone, type IconName } from '@novalumo/ui-core';
import Icon from './Icon.vue';

/** Feature: a round icon, heading and description (slot). The icon comes from icon or the icon slot. level is the heading level (3 by default) */
withDefaults(defineProps<{ title: string; icon?: IconName; tone?: FeatureTone; level?: 2 | 3 | 4 }>(), {
  icon: 'check',
  tone: '',
  level: 3,
});
</script>

<template>
  <div class="nv-feature">
    <span :class="featureIconClass(tone)"
      ><slot name="icon"><Icon :name="icon" /></slot
    ></span>
    <component :is="level === 2 ? 'h2' : level === 4 ? 'h4' : 'h3'" class="nv-heading nv-feature__title">{{ title }}</component>
    <div class="nv-feature__text"><slot /></div>
  </div>
</template>
