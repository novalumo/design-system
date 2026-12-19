<script setup lang="ts">
/** フッターのリンクの列（LinkGroup を並べる） */
withDefaults(defineProps<{ label?: string }>(), { label: 'フッター' });
</script>

<template>
  <nav :aria-label="label" class="nv-footer__nav"><slot /></nav>
</template>
