<script setup lang="ts">
import type { IconName } from '@novalumo/ui-core';
import Icon from './Icon.vue';

/** A sidebar link. current marks the current page (aria-current="page"); the icon slot replaces the icon */
defineProps<{ href: string; icon?: IconName; current?: boolean }>();
</script>

<template>
  <li>
    <a class="nv-sidebar__link" :href="href" :aria-current="current ? 'page' : undefined"
      ><slot name="icon"><Icon v-if="icon" :name="icon" /></slot><slot
    /></a>
  </li>
</template>
