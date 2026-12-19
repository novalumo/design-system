<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { bindTooltip } from '@novalumo/ui-core';

/** ツールチップ。中のボタンなどに aria-describedby="同じ id" を付ける。Esc で隠せる */
defineProps<{ id: string; text: string }>();
const el = ref<HTMLSpanElement>();
let unbind: (() => void) | undefined;
onMounted(() => {
  if (el.value) unbind = bindTooltip(el.value);
});
onBeforeUnmount(() => unbind?.());
</script>

<template>
  <span ref="el" class="nv-tooltip"><slot /><span :id="id" role="tooltip" class="nv-tooltip__bubble">{{ text }}</span></span>
</template>
