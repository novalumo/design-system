<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useId, watch } from 'vue';
import { bindDialog, buttonClass, dialogClass } from '@novalumo/ui-core';
import Icon from './Icon.vue';
import { useMessages } from './locale.ts';

/**
 * Dialog, opened and closed with v-model:open. Opens a native <dialog> with showModal()
 * (the browser handles focus trapping and Esc). The actions slot holds the buttons along the bottom.
 * To start afresh each time, render the slot only while open
 */
withDefaults(
  defineProps<{
    title: string;
    glass?: boolean;
    /** Confirmation of an action that can't be undone (role="alertdialog") */
    alert?: boolean;
    /** Adds a close button next to the title, and a click on the backdrop closes it */
    closable?: boolean;
    /** Accessible name of the close button */
    closeLabel?: string;
    /** While true nothing closes it (Esc, the close button, the backdrop) */
    busy?: boolean;
    /** Fills the screen, for doing one thing at a time */
    full?: boolean;
  }>(),
  { glass: true, alert: false, closeLabel: () => useMessages().close },
);
const open = defineModel<boolean>('open', { default: false });
const el = ref<HTMLDialogElement>();
const titleId = `nv-${useId()}-title`;
const sync = () => {
  const d = el.value;
  if (!d) return;
  if (open.value && !d.open) d.showModal();
  if (!open.value && d.open) d.close();
};
let unbind: (() => void) | undefined;
onMounted(() => {
  sync();
  if (el.value) unbind = bindDialog(el.value);
});
onBeforeUnmount(() => unbind?.());
watch(open, sync);
</script>

<template>
  <dialog
    ref="el"
    :role="alert ? 'alertdialog' : undefined"
    :class="dialogClass({ glass, full })"
    :aria-labelledby="titleId"
    :aria-busy="busy ? 'true' : undefined"
    :data-nv-closable="closable ? '' : undefined"
    @close="open = false"
  >
    <div v-if="closable" class="nv-dialog__head">
      <h2 :id="titleId" class="nv-dialog__title">{{ title }}</h2>
      <button
        type="button"
        :class="[buttonClass({ variant: 'ghost', iconOnly: true }), 'nv-dialog__close']"
        :aria-label="closeLabel"
        :disabled="busy"
      >
        <Icon name="close" />
      </button>
    </div>
    <h2 v-else :id="titleId" class="nv-dialog__title">{{ title }}</h2>
    <div v-if="full" class="nv-dialog__body"><slot /></div>
    <slot v-else />
    <div v-if="$slots.actions" class="nv-dialog__actions"><slot name="actions" /></div>
  </dialog>
</template>
