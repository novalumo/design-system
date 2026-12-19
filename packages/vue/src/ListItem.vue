<script setup lang="ts">
import Arrow from './Arrow.vue';

/** 一覧の行（行全体がリンク）。meta の slot に日付やタグを入れる */
defineProps<{ href: string; title: string }>();
</script>

<template>
  <li>
    <a class="nv-list__row" :href="href"
      ><span v-if="$slots.meta" class="nv-meta"><slot name="meta" /></span><span class="nv-list__title">{{ title }}</span><Arrow
    /></a>
  </li>
</template>
