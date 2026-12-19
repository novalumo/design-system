<script setup lang="ts">
import Arrow from './Arrow.vue';

/** A list row (the whole row is a link). The meta slot holds the date or tags */
defineProps<{ href: string; title: string }>();
</script>

<template>
  <li>
    <a class="nv-list__row" :href="href"
      ><span v-if="$slots.meta" class="nv-meta"><slot name="meta" /></span><span class="nv-list__title">{{ title }}</span><Arrow
    /></a>
  </li>
</template>
