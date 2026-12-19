<script setup lang="ts">
import { useMessages } from './locale.ts';
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { bindCombobox } from '@novalumo/ui-core';
import FieldFrame from './FieldFrame.vue';
import { useField } from './useField.ts';

export type ComboboxOption = { value: string; label: string; disabled?: boolean };

/** Combobox: type and pick a suggestion. Only suggestions containing the typed text show; Up, Down and Enter choose. v-model gets the chosen suggestion's value */
defineOptions({ inheritAttrs: false });
const props = withDefaults(
  defineProps<{
    label: string;
    options: ComboboxOption[];
    hint?: string;
    error?: string;
    required?: boolean;
    requiredLabel?: string;
    id?: string;
    listLabel?: string;
  }>(),
  { requiredLabel: () => useMessages().required, listLabel: () => useMessages().suggestions },
);
const model = defineModel<string>();
const f = useField(props);
const selectedLabel = computed(() => props.options.find((o) => o.value === model.value)?.label);
const el = ref<HTMLDivElement>();
const onChange = (e: Event) => {
  model.value = (e as CustomEvent<{ value: string }>).detail.value;
};
let unbind: (() => void) | undefined;
onMounted(() => {
  if (!el.value) return;
  unbind = bindCombobox(el.value);
  el.value.addEventListener('nv-change', onChange);
});
onBeforeUnmount(() => {
  unbind?.();
  el.value?.removeEventListener('nv-change', onChange);
});
</script>

<template>
  <FieldFrame
    :control-id="f.controlId.value"
    :label="label"
    :required="required"
    :required-label="requiredLabel"
    :hint="hint"
    :hint-id="f.hintId.value"
    :error="error"
    :error-id="f.errorId.value"
  >
    <div ref="el" class="nv-combobox">
      <input
        :id="f.controlId.value"
        class="nv-input"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded="false"
        :aria-controls="`${f.controlId.value}-list`"
        autocomplete="off"
        :value="selectedLabel"
        :required="required"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="f.describedBy.value"
        v-bind="$attrs"
      />
      <div :id="`${f.controlId.value}-list`" role="listbox" class="nv-combobox__list" :aria-label="listLabel" hidden>
        <div
          v-for="(o, i) in options"
          :id="`${f.controlId.value}-opt-${i}`"
          :key="o.value"
          role="option"
          class="nv-combobox__option"
          :data-value="o.value"
          :aria-selected="o.value === model ? 'true' : 'false'"
          :aria-disabled="o.disabled ? 'true' : undefined"
        >
          {{ o.label }}
        </div>
      </div>
    </div>
  </FieldFrame>
</template>
