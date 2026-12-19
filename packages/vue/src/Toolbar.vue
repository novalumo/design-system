<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { bindToolbar } from '@novalumo/ui-core';

/** Toolbar: a strip of action buttons with one Tab stop; left, right, Home and End move inside. Contains Buttons and ToolbarSeparators */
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
