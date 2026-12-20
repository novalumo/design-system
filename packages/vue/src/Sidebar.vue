<script setup lang="ts">
import { useMessages } from './locale.ts';

/** App sidebar: the main navigation column of an app on wide screens (on phones, use IconNav variant="bottom"). label names the landmark */
withDefaults(defineProps<{ label?: string }>(), { label: () => useMessages().main });
</script>

<template>
  <nav class="nv-sidebar" :aria-label="label"><slot /></nav>
</template>
