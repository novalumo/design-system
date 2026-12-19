<script setup lang="ts">
import { useMessages } from './locale.ts';
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue';
import { bindCommand, commandHTML, type CommandItem } from '@novalumo/ui-core';

/**
 * Command palette: a dialog to filter by typing, move with Up/Down and pick an action with Enter or a click. v-model:open opens and closes it; choosing emits select (value) and closes.
 * With hotkey="k", Ctrl/⌘+K also toggles it. core draws the contents
 */
const props = withDefaults(
  defineProps<{
    id?: string;
    items: CommandItem[];
    label?: string;
    inputLabel?: string;
    placeholder?: string;
    emptyText?: string;
    /** Key that toggles it together with Ctrl/⌘ (for example k) */
    hotkey?: string;
    glass?: boolean;
  }>(),
  { label: () => useMessages().commands, glass: true },
);
const t = useMessages();
const emit = defineEmits<{ select: [value: string] }>();
const open = defineModel<boolean>('open', { default: false });
const auto = useId();
const cid = computed(() => props.id ?? `nv-${auto}`);
const html = computed(() =>
  commandHTML({
    id: cid.value,
    items: props.items,
    label: props.label,
    inputLabel: props.inputLabel,
    placeholder: props.placeholder,
    emptyText: props.emptyText,
    locale: t.locale,
  }),
);
const el = ref<HTMLDialogElement>();
const sync = () => {
  const d = el.value;
  if (!d) return;
  if (open.value && !d.open) d.showModal();
  if (!open.value && d.open) d.close();
};
watch(open, sync);
const onChange = (e: Event) => emit('select', (e as CustomEvent<{ value: string }>).detail.value);
let unbind: (() => void) | undefined;
onMounted(() => {
  sync();
  if (!el.value) return;
  unbind = bindCommand(el.value);
  el.value.addEventListener('nv-change', onChange);
});
onBeforeUnmount(() => {
  unbind?.();
  el.value?.removeEventListener('nv-change', onChange);
});
</script>

<template>
  <!-- The contents are HTML built by core (core escapes labels and the like) -->
  <!-- eslint-disable-next-line vue/no-v-html -->
  <dialog
    :id="cid"
    ref="el"
    :class="['nv-command', glass && 'nv-glass']"
    :aria-label="label"
    :data-nv-hotkey="hotkey"
    @close="open = false"
    v-html="html"
  ></dialog>
</template>
