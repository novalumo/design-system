<script setup lang="ts">
import { useMessages } from './locale.ts';
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { bindNumber } from '@novalumo/ui-core';
import FieldFrame from './FieldFrame.vue';
import Icon from './Icon.vue';
import { useField } from './useField.ts';

/** Number input with step buttons at both ends (skipped by Tab; the keyboard uses Up and Down). Other attributes go on the input */
defineOptions({ inheritAttrs: false });
const props = withDefaults(
  defineProps<{
    label: string;
    hint?: string;
    error?: string;
    required?: boolean;
    requiredLabel?: string;
    id?: string;
    decrementLabel?: string;
    incrementLabel?: string;
  }>(),
  {
    requiredLabel: () => useMessages().required,
    decrementLabel: () => useMessages().decrement,
    incrementLabel: () => useMessages().increment,
  },
);
const model = defineModel<number | string>();
const f = useField(props);
const el = ref<HTMLDivElement>();
let unbind: (() => void) | undefined;
onMounted(() => {
  if (el.value) unbind = bindNumber(el.value);
});
onBeforeUnmount(() => unbind?.());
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
    <div ref="el" class="nv-number">
      <button type="button" class="nv-number__dec" tabindex="-1" :aria-label="decrementLabel" :aria-controls="f.controlId.value">
        <Icon name="minus" />
      </button>
      <input
        :id="f.controlId.value"
        v-model="model"
        class="nv-input"
        :required="required"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="f.describedBy.value"
        v-bind="$attrs"
        type="number"
      />
      <button type="button" class="nv-number__inc" tabindex="-1" :aria-label="incrementLabel" :aria-controls="f.controlId.value">
        <Icon name="plus" />
      </button>
    </div>
  </FieldFrame>
</template>
