<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { bindPopover } from '@novalumo/ui-core';

/** Popover. Put popovertarget="the same id" on the opener. An outside click or Esc closes it */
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
