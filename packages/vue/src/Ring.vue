<script setup lang="ts">
import { computed } from 'vue';
import { clampPercent } from '@novalumo/ui-core';
import { useMessages } from './locale.ts';

/** Progress ring. The number is also shown as text inside */
const props = defineProps<{ value: number; label?: string }>();
const t = useMessages();
const v = computed(() => clampPercent(props.value));
</script>

<template>
  <span class="nv-ring" :style="{ '--value': v }" role="img" :aria-label="label ?? t.percent(v)"><slot>{{ v }}%</slot></span>
</template>
