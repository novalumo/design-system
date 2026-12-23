<script setup lang="ts">
import { toastGroupClass, type ToastPlacement } from '@novalumo/ui-core';
import { useMessages } from './locale.ts';

/** Where Toasts stack, fixed to an edge of the screen. Keep it on the page and add Toasts to it, so they are announced. label names the area */
withDefaults(defineProps<{ placement?: ToastPlacement; label?: string }>(), { label: () => useMessages().notifications });
</script>

<template>
  <div role="region" :aria-label="label" aria-live="polite" :class="toastGroupClass(placement)"><slot /></div>
</template>
