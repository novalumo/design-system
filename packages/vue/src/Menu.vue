<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { bindMenu } from '@novalumo/ui-core';

/** Menu (a floating surface). Up and Down move between items. With an id and popover="auto", a popovertarget button opens it. showLabel also shows the label as a small heading */
withDefaults(defineProps<{ label: string; showLabel?: boolean; glass?: boolean }>(), { glass: true });
const el = ref<HTMLDivElement>();
let unbind: (() => void) | undefined;
onMounted(() => {
  if (el.value) unbind = bindMenu(el.value);
});
onBeforeUnmount(() => unbind?.());
</script>

<template>
  <div ref="el" role="menu" :aria-label="label" :class="['nv-menu', glass && 'nv-glass']">
    <p v-if="showLabel" class="nv-menu__label" aria-hidden="true">{{ label }}</p>
    <slot />
  </div>
</template>
