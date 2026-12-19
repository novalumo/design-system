<script setup lang="ts">
/** くるくる（読み込み中） */
withDefaults(defineProps<{ label?: string }>(), { label: '読み込み中' });
</script>

<template>
  <span role="status" class="nv-spinner"><span class="nv-visually-hidden">{{ label }}</span></span>
</template>
