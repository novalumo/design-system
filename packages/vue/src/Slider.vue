<script setup lang="ts">
import { computed } from 'vue';
import { sliderPercent } from '@novalumo/ui-core';

/** スライダー（<input type="range">）。v-model で値を受け渡す。名前は aria-label か外の <label> で付ける */
const props = withDefaults(defineProps<{ min?: number; max?: number }>(), { min: 0, max: 100 });
const model = defineModel<number>({ default: 50 });
const pct = computed(() => `${sliderPercent(model.value, props.min, props.max)}%`);
</script>

<template>
  <input
    type="range"
    class="nv-slider"
    :min="min"
    :max="max"
    :value="model"
    :style="{ '--_pct': pct }"
    @input="model = Number(($event.target as HTMLInputElement).value)"
  />
</template>
