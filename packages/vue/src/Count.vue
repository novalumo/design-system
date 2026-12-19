<script setup lang="ts">
import { countClass } from '@novalumo/ui-core';

/** A small fill for a count or NEW. Not for categories */
defineProps<{ brand?: boolean }>();
</script>

<template>
  <span :class="countClass(brand)"><slot /></span>
</template>
