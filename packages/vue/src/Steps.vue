<script setup lang="ts">
import { stepAttrs, stepState } from '@novalumo/ui-core';

export type StepItem = { title: string; description?: string };

/** Steps. current counts from 1. Done steps are filled with ink, the current one with the gradient */
defineProps<{ items: StepItem[]; current: number }>();
</script>

<template>
  <ol class="nv-steps">
    <li v-for="(item, i) in items" :key="i" v-bind="stepAttrs(stepState(i, current))">
      <span
        ><strong>{{ item.title }}</strong><template v-if="item.description"><br />{{ item.description }}</template></span
      >
    </li>
  </ol>
</template>
