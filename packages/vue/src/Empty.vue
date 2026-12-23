<script setup lang="ts">
import type { IconName } from '@novalumo/ui-core';
import Icon from './Icon.vue';

/** Empty state: an icon, one line on why it is empty (title), and what to do next (slot: a sentence and a Button). The icon slot replaces the icon */
defineProps<{ title: string; icon?: IconName }>();
</script>

<template>
  <div class="nv-empty">
    <span v-if="icon || $slots.icon" class="nv-empty__icon" aria-hidden="true"
      ><slot name="icon"><Icon v-if="icon" :name="icon" /></slot
    ></span>
    <p class="nv-empty__title">{{ title }}</p>
    <div class="nv-empty__body"><slot /></div>
  </div>
</template>
