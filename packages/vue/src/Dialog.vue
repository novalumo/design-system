<script setup lang="ts">
import { onMounted, ref, useId, watch } from 'vue';

/**
 * Dialog, opened and closed with v-model:open. Opens a native <dialog> with showModal()
 * (the browser handles focus trapping and Esc). The actions slot holds the buttons along the bottom
 */
withDefaults(
  defineProps<{
    title: string;
    glass?: boolean;
    /** Confirmation of an action that can't be undone (role="alertdialog") */
    alert?: boolean;
  }>(),
  { glass: true, alert: false },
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
onMounted(sync);
watch(open, sync);
</script>

<template>
  <dialog
    ref="el"
    :role="alert ? 'alertdialog' : undefined"
    :class="['nv-dialog', glass && 'nv-glass']"
    :aria-labelledby="titleId"
    @close="open = false"
  >
    <h2 :id="titleId" class="nv-dialog__title">{{ title }}</h2>
    <slot />
    <div v-if="$slots.actions" class="nv-dialog__actions"><slot name="actions" /></div>
  </dialog>
</template>
