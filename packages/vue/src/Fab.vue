<script setup lang="ts">
import type { IconName } from '@novalumo/ui-core';
import Icon from './Icon.vue';

/** FAB（画面でいちばん大事な操作）。extended で文字も見せる。アイコンは icon か icon の slot */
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
