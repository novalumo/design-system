<script setup lang="ts">
import { useMessages } from './locale.ts';
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { bindPassword } from '@novalumo/ui-core';
import FieldFrame from './FieldFrame.vue';
import Icon from './Icon.vue';
import { useField } from './useField.ts';

/** Password input with a visibility toggle (named by showLabel, state in aria-pressed). Other attributes go on the input */
defineOptions({ inheritAttrs: false });
const props = withDefaults(
  defineProps<{
    label: string;
    hint?: string;
    error?: string;
    required?: boolean;
    requiredLabel?: string;
    id?: string;
    showLabel?: string;
  }>(),
  { requiredLabel: () => useMessages().required, showLabel: () => useMessages().showPassword },
);
const model = defineModel<string>();
const f = useField(props);
const el = ref<HTMLDivElement>();
let unbind: (() => void) | undefined;
onMounted(() => {
  if (el.value) unbind = bindPassword(el.value);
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
    <div ref="el" class="nv-password">
      <input
        :id="f.controlId.value"
        v-model="model"
        class="nv-input"
        :required="required"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="f.describedBy.value"
        v-bind="$attrs"
        type="password"
      />
      <button type="button" class="nv-password__toggle" :aria-label="showLabel" aria-pressed="false" :aria-controls="f.controlId.value">
        <Icon name="eye" /><Icon name="eye-off" />
      </button>
    </div>
  </FieldFrame>
</template>
