<script setup lang="ts">
import { mediaClass, type MediaRatio } from '@novalumo/ui-core';

/** Media: a frame for an image or video (put the img inside). ratio is the shape; decor adds the small dot on the edge */
withDefaults(defineProps<{ ratio?: MediaRatio; decor?: boolean }>(), { ratio: 'wide', decor: false });
</script>

<template>
  <div :class="mediaClass({ ratio, decor })"><slot /></div>
</template>
