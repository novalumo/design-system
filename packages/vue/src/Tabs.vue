<script setup lang="ts">
import { ref } from 'vue';
import { nextTabIndex } from '@novalumo/ui-core';

export type TabItem = { value: string; label: string; disabled?: boolean; controls?: string };

/** Tabs (segment). v-model gets the chosen value. Chosen by click and the left, right, Home and End keys */
const props = defineProps<{ items: TabItem[]; label: string }>();
const model = defineModel<string>();
const buttons = ref<HTMLButtonElement[]>([]);
const current = () => model.value ?? props.items[0]?.value;

const select = (i: number) => {
  const item = props.items[i];
  if (!item || item.disabled) return;
  model.value = item.value;
  buttons.value[i]?.focus();
};
const onKeydown = (e: KeyboardEvent, i: number) => {
  const next = nextTabIndex(e.key, i, props.items.length);
  if (next === null) return;
  e.preventDefault();
  select(next);
};
</script>

<template>
  <div role="tablist" :aria-label="label" class="nv-tabs">
    <button
      v-for="(item, i) in items"
      :key="item.value"
      ref="buttons"
      type="button"
      role="tab"
      class="nv-tab"
      :aria-selected="item.value === current()"
      :aria-controls="item.controls"
      :tabindex="item.value === current() ? 0 : -1"
      :disabled="item.disabled"
      @click="select(i)"
      @keydown="onKeydown($event, i)"
    >
      {{ item.label }}
    </button>
  </div>
</template>
