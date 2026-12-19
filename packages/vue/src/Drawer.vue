<script setup lang="ts">
import { useMessages } from './locale.ts';
import { onMounted, ref, useId, watch } from 'vue';
import { buttonClass, drawerClass, isBackdropClick, type DrawerPlacement } from '@novalumo/ui-core';
import Icon from './Icon.vue';

/**
 * ドロワー。v-model:open で開閉する。placement: end（右から、既定）・start・bottom・full（全画面メニュー）。
 * 閉じるボタン・Esc・背景で閉じる
 */
withDefaults(defineProps<{ title: string; placement?: DrawerPlacement; glass?: boolean; closeLabel?: string }>(), {
  placement: 'end',
  glass: true,
  closeLabel: () => useMessages().close,
});
const open = defineModel<boolean>('open', { default: false });
const el = ref<HTMLDialogElement>();
const titleId = `nv-${useId()}-title`;
const sync = () => {
  const d = el.value;
  if (!d) return;
  if (open.value && !d.open) d.showModal();
  if (!open.value && d.open) d.close();
};
onMounted(sync);
watch(open, sync);
const onClick = (e: MouseEvent) => {
  if (el.value && isBackdropClick(el.value, e)) el.value.close();
};
</script>

<template>
  <dialog ref="el" :class="drawerClass(placement, glass)" :aria-labelledby="titleId" @close="open = false" @click="onClick">
    <div class="nv-drawer__head">
      <h2 :id="titleId" class="nv-drawer__title">{{ title }}</h2>
      <button type="button" :class="buttonClass({ variant: 'ghost', iconOnly: true })" :aria-label="closeLabel" @click="el?.close()">
        <Icon name="close" />
      </button>
    </div>
    <div class="nv-drawer__body"><slot /></div>
  </dialog>
</template>
