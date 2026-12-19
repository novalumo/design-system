<script setup lang="ts">
import type { IconName } from '@novalumo/ui-core';
import Icon from './Icon.vue';

/** One IconNav item. The icon comes from icon or the icon slot; keep the words short */
withDefaults(defineProps<{ href: string; icon?: IconName; current?: boolean }>(), { icon: 'home', current: false });
</script>

<template>
  <li>
    <a class="nv-iconnav__link" :aria-current="current ? 'page' : undefined" :href="href"
      ><slot name="icon"><Icon :name="icon" /></slot><span><slot /></span
    ></a>
  </li>
</template>
