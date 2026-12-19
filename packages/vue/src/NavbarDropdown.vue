<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { bindDropdown } from '@novalumo/ui-core';
import Icon from './Icon.vue';

/** ナビのドロップダウン（NavbarLinks の中に置く）。<details> で開閉し、外を押す・Esc で閉じる。mega でメガメニュー */
withDefaults(defineProps<{ label: string; mega?: boolean }>(), { mega: false });
const el = ref<HTMLDetailsElement>();
let unbind: (() => void) | undefined;
onMounted(() => {
  if (el.value) unbind = bindDropdown(el.value);
});
onBeforeUnmount(() => unbind?.());
</script>

<template>
  <li class="nv-navbar__item">
    <details ref="el" :class="['nv-dropdown', mega && 'nv-dropdown--mega']">
      <summary class="nv-navbar__link">{{ label }}<Icon name="chevron" /></summary>
      <div class="nv-dropdown__panel nv-glass"><slot /></div>
    </details>
  </li>
</template>
