<script setup lang="ts">
import { useMessages } from './locale.ts';
/** The footer's link columns (LinkGroups) */
withDefaults(defineProps<{ label?: string }>(), { label: () => useMessages().footer });
</script>

<template>
  <nav :aria-label="label" class="nv-footer__nav"><slot /></nav>
</template>
