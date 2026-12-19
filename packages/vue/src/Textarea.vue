<script setup lang="ts">
import { useMessages } from './locale.ts';
import FieldFrame from './FieldFrame.vue';
import { useField } from './useField.ts';

/** Multi-line input (with label). v-model passes the value. Other attributes go on the input */
defineOptions({ inheritAttrs: false });
const props = withDefaults(
  defineProps<{ label: string; hint?: string; error?: string; required?: boolean; requiredLabel?: string; id?: string }>(),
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
    <textarea
      :id="f.controlId.value"
      v-model="model"
      class="nv-input"
      :required="required"
      :aria-invalid="error ? true : undefined"
      :aria-describedby="f.describedBy.value"
      v-bind="$attrs"
    />
  </FieldFrame>
</template>
