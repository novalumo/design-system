<script setup lang="ts">
import { computed } from 'vue';
import { clampPercent, progressClass, type ProgressSize, type ProgressTone } from '@novalumo/ui-core';

/** Progress bar. Without value (0–100), a moving band */
const props = defineProps<{
  value?: number;
  label: string;
  /** State colour. Say the state in label or in text next to the bar too */
  tone?: ProgressTone;
  size?: ProgressSize;
}>();
const v = computed(() => (props.value === undefined ? undefined : clampPercent(props.value)));
</script>

<template>
  <div v-if="v === undefined" role="progressbar" :aria-label="label" :class="progressClass({ tone, size, indeterminate: true })"></div>
  <div
    v-else
    role="progressbar"
    :aria-label="label"
    aria-valuemin="0"
    aria-valuemax="100"
    :aria-valuenow="v"
    :class="progressClass({ tone, size })"
    :style="{ '--value': v }"
  ></div>
</template>
