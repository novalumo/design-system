<script setup lang="ts">
import { useMessages } from './locale.ts';
import FieldFrame from './FieldFrame.vue';
import { useField } from './useField.ts';

export type SelectOption = { value: string; label: string; disabled?: boolean };

/** Select (with label). Pass options, or <option> elements in the slot */
defineOptions({ inheritAttrs: false });
const props = withDefaults(
  defineProps<{
    label: string;
    options?: SelectOption[];
    hint?: string;
    error?: string;
    required?: boolean;
    requiredLabel?: string;
    id?: string;
  }>(),
  { requiredLabel: () => useMessages().required },
);
const model = defineModel<string>();
const f = useField(props);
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
    <select
      :id="f.controlId.value"
      v-model="model"
      class="nv-input"
      :required="required"
      :aria-invalid="error ? true : undefined"
      :aria-describedby="f.describedBy.value"
      v-bind="$attrs"
    >
      <option v-for="o in options" :key="o.value" :value="o.value" :disabled="o.disabled">{{ o.label }}</option>
      <slot />
    </select>
  </FieldFrame>
</template>
