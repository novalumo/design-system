<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { bindToolbar } from '@novalumo/ui-core';

/** ツールバー: 操作ボタンの帯。Tab で入るのは 1 つで、中は左右・Home・End で移る。中は Button と ToolbarSeparator */
defineProps<{ label: string }>();
const el = ref<HTMLDivElement>();
let unbind: (() => void) | undefined;
onMounted(() => {
  if (el.value) unbind = bindToolbar(el.value);
});
onBeforeUnmount(() => unbind?.());
</script>

<template>
  <div ref="el" role="toolbar" :aria-label="label" class="nv-toolbar"><slot /></div>
</template>
