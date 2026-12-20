<script setup lang="ts">
import { bandClass, type BandTone } from '@novalumo/ui-core';

/** Band: a rounded block of colour that sets a section apart. tone="ink" is dark and switches the components inside to their dark look. bleed runs edge to edge with the content aligned to the page width */
withDefaults(defineProps<{ tone?: BandTone; bleed?: boolean }>(), { tone: 'muted', bleed: false });
</script>

<template>
  <section :class="bandClass(tone, bleed)" :data-theme="tone === 'ink' ? 'dark' : undefined"><slot /></section>
</template>
