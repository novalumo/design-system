<script setup lang="ts">
import { onMounted, ref, useId, watch } from 'vue';

/**
 * ダイアログ。v-model:open で開閉する。ネイティブの <dialog> を showModal() で開く
 * （フォーカスの閉じ込めと Esc はブラウザが行う）。actions の slot に下のボタンを入れる
 */
withDefaults(
  defineProps<{
    title: string;
    glass?: boolean;
    /** 取り消せない操作の確認（role="alertdialog"） */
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
