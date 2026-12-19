<script setup lang="ts">
/** Prose: typesets the plain HTML inside (headings, paragraphs, lists, quotes, code, tables, images). Put CMS output in as is. size="lg" is for articles (18px) */
withDefaults(defineProps<{ size?: 'md' | 'lg' }>(), { size: 'md' });
</script>

<template>
  <div :class="['nv-prose', size === 'lg' && 'nv-prose--lg']"><slot /></div>
</template>
