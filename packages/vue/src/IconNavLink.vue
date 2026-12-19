<script setup lang="ts">
import type { IconName } from '@novalumo/ui-core';
import Icon from './Icon.vue';

/** IconNav の 1 項目。アイコンは icon か icon の slot、ことばは短く */
withDefaults(defineProps<{ href: string; icon?: IconName; current?: boolean }>(), { icon: 'home', current: false });
</script>

<template>
  <li>
    <a class="nv-iconnav__link" :aria-current="current ? 'page' : undefined" :href="href"
      ><slot name="icon"><Icon :name="icon" /></slot><span><slot /></span
    ></a>
  </li>
</template>
