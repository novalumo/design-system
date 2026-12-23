<script setup lang="ts">
import { heatmapHTML, type HeatmapItem } from '@novalumo/ui-core';

/** Heatmap: how much there was on each day, darker with more. core draws the contents */
defineProps<{
  /** One square each, in reading order. level is 0–4 (heatmapLevel works it out from a goal) */
  items: HeatmapItem[];
  label: string;
  /** Headings above the squares (weekdays). Their number sets the number of columns, 7 by default */
  columns?: string[];
}>();
</script>

<template>
  <!-- The contents are HTML built by core (core escapes the text) -->
  <!-- eslint-disable-next-line vue/no-v-html -->
  <div
    role="group"
    :aria-label="label"
    class="nv-heatmap"
    :style="{ '--_cols': columns?.length || 7 }"
    v-html="heatmapHTML(items, columns)"
  ></div>
</template>
