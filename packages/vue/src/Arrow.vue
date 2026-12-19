<script setup lang="ts">
import { arrowClass, type ArrowVariant } from '@novalumo/ui-core';
import Icon from './Icon.vue';

/** Round arrow, only for “go forward” actions */
withDefaults(defineProps<{ variant?: ArrowVariant }>(), { variant: '' });
</script>

<template>
  <span :class="arrowClass(variant)"><Icon name="arrow" /></span>
</template>
