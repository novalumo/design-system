<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { bindTree, setTreeValue, treeHTML, type TreeNode } from '@novalumo/ui-core';

/**
 * ツリー: 入れ子の一覧から 1 つを選ぶ。v-model に選んだ項目の value が入る。上下で移り、右で開く・左で閉じる。
 * 中身は core が描く。開け閉めは DOM に任せ、値が変わっても描き直さずに合わせる
 */
const props = defineProps<{ items: TreeNode[]; label: string }>();
const model = defineModel<string>();
// 開け閉めを保つため、描き直すのは items が変わったときだけ（値は watch で合わせる）。reactive でない変数で今の値を持つ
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
  <!-- 中身は core が作る HTML（ラベルは core がエスケープする） -->
  <!-- eslint-disable-next-line vue/no-v-html -->
  <div ref="el" role="tree" :aria-label="label" class="nv-tree" :data-nv-value="model" v-html="html"></div>
</template>
