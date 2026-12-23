<script setup lang="ts">
import { sidebarClass } from '@novalumo/ui-core';
import { useMessages } from './locale.ts';

/** App sidebar: the main navigation column of an app on wide screens (on phones, use fixed or IconNav variant="bottom"). label names the landmark; fixed keeps it at the left edge of the screen, and at the top on narrow screens */
withDefaults(defineProps<{ label?: string; fixed?: boolean }>(), { label: () => useMessages().main, fixed: false });
</script>

<template>
  <nav :class="sidebarClass(fixed)" :aria-label="label"><slot /></nav>
</template>
