<script setup lang="ts">
import { barChartHTML, type BarItem } from '@novalumo/ui-core';

/** Bar chart for a few figures side by side, with every figure written above its bar. core draws the contents */
defineProps<{
  items: BarItem[];
  label: string;
  /** The value of a full bar. Without it, the largest value is */
  max?: number;
}>();
</script>

<template>
  <!-- The contents are HTML built by core (core escapes the text) -->
  <!-- eslint-disable-next-line vue/no-v-html -->
  <ul :aria-label="label" class="nv-bars" v-html="barChartHTML(items, max)"></ul>
</template>
