<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { bindPopover } from '@novalumo/ui-core';

/** ポップオーバー。開くボタンに popovertarget="同じ id" を付ける。外を押す・Esc で閉じる */
withDefaults(defineProps<{ id: string; glass?: boolean }>(), { glass: true });
const el = ref<HTMLDivElement>();
let unbind: (() => void) | undefined;
onMounted(() => {
  if (el.value) unbind = bindPopover(el.value);
});
onBeforeUnmount(() => unbind?.());
</script>

<template>
  <div :id="id" ref="el" popover="auto" :class="['nv-popover', glass && 'nv-glass']"><slot /></div>
</template>
