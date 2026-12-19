<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { bindMenu } from '@novalumo/ui-core';

/** メニュー（浮く面）。上下キーで項目を移る。id と popover="auto" を付けると、popovertarget のボタンで開くメニューになる */
withDefaults(defineProps<{ label: string; glass?: boolean }>(), { glass: true });
const el = ref<HTMLDivElement>();
let unbind: (() => void) | undefined;
onMounted(() => {
  if (el.value) unbind = bindMenu(el.value);
});
onBeforeUnmount(() => unbind?.());
</script>

<template>
  <div ref="el" role="menu" :aria-label="label" :class="['nv-menu', glass && 'nv-glass']"><slot /></div>
</template>
