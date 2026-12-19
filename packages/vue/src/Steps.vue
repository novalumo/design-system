<script setup lang="ts">
import { stepAttrs, stepState } from '@novalumo/ui-core';

export type StepItem = { title: string; description?: string };

/** 手順。current は 1 から数える。済んだ手順は墨、いまの手順はグラデーションで塗る */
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
