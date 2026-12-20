<script setup lang="ts">
import { bandClass, type BandTone } from '@novalumo/ui-core';

/** Band: a rounded block of colour that sets a section apart. tone="ink" is dark and switches the components inside to their dark look */
withDefaults(defineProps<{ tone?: BandTone }>(), { tone: 'muted' });
</script>

<template>
  <section :class="bandClass(tone)" :data-theme="tone === 'ink' ? 'dark' : undefined"><slot /></section>
</template>
