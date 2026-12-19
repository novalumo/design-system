<script setup lang="ts">
import { computed } from 'vue';
import { clampPercent } from '@novalumo/ui-core';

/** 進み具合の線。value（0〜100）を省くと流れる帯 */
const props = defineProps<{ value?: number; label: string }>();
const v = computed(() => (props.value === undefined ? undefined : clampPercent(props.value)));
</script>

<template>
  <div v-if="v === undefined" role="progressbar" :aria-label="label" class="nv-progress nv-progress--indeterminate"></div>
  <div
    v-else
    role="progressbar"
    :aria-label="label"
    aria-valuemin="0"
    aria-valuemax="100"
    :aria-valuenow="v"
    class="nv-progress"
    :style="{ '--value': v }"
  ></div>
</template>
