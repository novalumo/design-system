<script setup lang="ts">
import { slideColumnsClass, type SlideColumnsRatio } from '@novalumo/ui-core';

/** Two columns on a slide. Each child is a column; ratio sets their widths (1:1 by default) */
withDefaults(defineProps<{ ratio?: SlideColumnsRatio }>(), { ratio: '1:1' });
</script>

<template>
  <div :class="slideColumnsClass(ratio)"><slot /></div>
</template>
