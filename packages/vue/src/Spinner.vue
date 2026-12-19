<script setup lang="ts">
import { useMessages } from './locale.ts';
/** くるくる（読み込み中） */
withDefaults(defineProps<{ label?: string }>(), { label: () => useMessages().loading });
</script>

<template>
  <span role="status" class="nv-spinner"><span class="nv-visually-hidden">{{ label }}</span></span>
</template>
