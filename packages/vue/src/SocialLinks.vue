<script setup lang="ts">
import { useMessages } from './locale.ts';
/** A row of social icons */
withDefaults(defineProps<{ label?: string }>(), { label: () => useMessages().social });
</script>

<template>
  <ul :aria-label="label" class="nv-social">
    <slot />
  </ul>
</template>
