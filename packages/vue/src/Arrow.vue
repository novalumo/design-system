<script setup lang="ts">
import { arrowClass, type ArrowVariant } from '@novalumo/ui-core';
import Icon from './Icon.vue';

/** 丸い矢印。「進む」操作にだけ付ける */
withDefaults(defineProps<{ variant?: ArrowVariant }>(), { variant: '' });
</script>

<template>
  <span :class="arrowClass(variant)"><Icon name="arrow" /></span>
</template>
