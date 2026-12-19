<script setup lang="ts">
import type { IconName } from '@novalumo/ui-core';
import Icon from './Icon.vue';

/** FAB (the most important action on the screen). extended shows the text too. The icon comes from icon or the icon slot */
withDefaults(defineProps<{ label: string; icon?: IconName; extended?: boolean; href?: string }>(), { icon: 'plus', extended: false });
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :type="href ? undefined : 'button'"
    :href="href"
    :class="['nv-fab', extended && 'nv-fab--extended']"
    :aria-label="extended ? undefined : label"
  >
    <slot name="icon"><Icon :name="icon" /></slot>
    <span v-if="extended">{{ label }}</span>
  </component>
</template>
