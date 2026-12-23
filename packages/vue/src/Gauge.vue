<script setup lang="ts">
import { gaugeAttrs, gaugeClass, gaugeHTML, gaugePercent, type GaugeTone } from '@novalumo/ui-core';

/** Gauge: a surface that fills up towards a limit (time spent, storage used). core draws the contents */
const props = defineProps<{
  value: number;
  /** The limit. Defaults to 100 */
  max?: number;
  /** What it measures. Change the words along with the tone, so the state does not rest on colour alone */
  label: string;
  /** The large figure. Defaults to the value */
  text?: string;
  /** A small note after the figure (“/ 50:00”) */
  note?: string;
  tone?: GaugeTone;
}>();
</script>

<template>
  <!-- The contents are HTML built by core (core escapes the text) -->
  <!-- eslint-disable-next-line vue/no-v-html -->
  <div
    v-bind="gaugeAttrs(props)"
    :class="gaugeClass(tone)"
    :style="{ '--value': gaugePercent(value, max) }"
    v-html="gaugeHTML(props)"
  ></div>
</template>
