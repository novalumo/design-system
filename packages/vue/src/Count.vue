<script setup lang="ts">
import { countClass } from '@novalumo/ui-core';

/** 件数や NEW の小さな塗り。分類には使わない */
defineProps<{ brand?: boolean }>();
</script>

<template>
  <span :class="countClass(brand)"><slot /></span>
</template>
