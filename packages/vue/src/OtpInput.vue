<script setup lang="ts">
import { useMessages } from './locale.ts';
import FieldFrame from './FieldFrame.vue';
import { useField } from './useField.ts';

/** One-time code input. It is a single input, so pasting and SMS autofill just work. Other attributes go on the input */
defineOptions({ inheritAttrs: false });
const props = withDefaults(
  defineProps<{ label: string; hint?: string; error?: string; required?: boolean; requiredLabel?: string; id?: string; length?: number }>(),
  { requiredLabel: () => useMessages().required, length: 6 },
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
    <input
      :id="f.controlId.value"
      v-model="model"
      class="nv-input nv-otp"
      inputmode="numeric"
      autocomplete="one-time-code"
      :maxlength="length"
      pattern="[0-9]*"
      :style="{ '--_len': length }"
      :required="required"
      :aria-invalid="error ? true : undefined"
      :aria-describedby="f.describedBy.value"
      v-bind="$attrs"
    />
  </FieldFrame>
</template>
