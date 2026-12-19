<script setup lang="ts">
import { iconPaths, type IconName } from '@novalumo/ui-core';

/** Line icon (decorative; meaning comes from adjacent text or aria-label) */
defineProps<{ name: IconName }>();
</script>

<template>
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path :d="iconPaths[name]" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
</template>
