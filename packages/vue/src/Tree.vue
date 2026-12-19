<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { bindTree, setTreeValue, treeHTML, type TreeNode } from '@novalumo/ui-core';

/**
 * Tree: pick one item from a nested list. v-model gets the chosen item's value. Up and Down move, Right opens, Left closes.
 * core draws the contents. Expansion is left to the DOM, and a changed value is synced without redrawing
 */
const props = defineProps<{ items: TreeNode[]; label: string }>();
const model = defineModel<string>();
// To keep expansion state, redraw only when items change (the value is synced in a watch). The current value lives in a non-reactive variable
let current = model.value;
const html = computed(() => treeHTML(props.items, current));
const el = ref<HTMLDivElement>();
watch(
  [model, html],
  ([v]) => {
    current = v;
    if (el.value) setTreeValue(el.value, v);
  },
  { flush: 'post' },
);
const onChange = (e: Event) => {
  model.value = (e as CustomEvent<{ value: string }>).detail.value;
};
let unbind: (() => void) | undefined;
onMounted(() => {
  if (!el.value) return;
  unbind = bindTree(el.value);
  el.value.addEventListener('nv-change', onChange);
});
onBeforeUnmount(() => {
  unbind?.();
  el.value?.removeEventListener('nv-change', onChange);
});
</script>

<template>
  <!-- The contents are HTML built by core (core escapes the labels) -->
  <!-- eslint-disable-next-line vue/no-v-html -->
  <div ref="el" role="tree" :aria-label="label" class="nv-tree" :data-nv-value="model" v-html="html"></div>
</template>
