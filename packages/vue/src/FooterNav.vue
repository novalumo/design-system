<script setup lang="ts">
import { useMessages } from './locale.ts';
/** フッターのリンクの列（LinkGroup を並べる） */
withDefaults(defineProps<{ label?: string }>(), { label: () => useMessages().footer });
</script>

<template>
  <nav :aria-label="label" class="nv-footer__nav"><slot /></nav>
</template>
