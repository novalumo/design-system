<script setup lang="ts">
import { useMessages } from './locale.ts';
/** SNS のアイコンの並び */
withDefaults(defineProps<{ label?: string }>(), { label: () => useMessages().social });
</script>

<template>
  <ul :aria-label="label" class="nv-social">
    <slot />
  </ul>
</template>
