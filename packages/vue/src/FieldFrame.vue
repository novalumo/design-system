<script setup lang="ts">
import Icon from './Icon.vue';

defineProps<{
  controlId: string;
  label?: string;
  required?: boolean;
  requiredLabel: string;
  hint?: string;
  hintId?: string;
  error?: string;
  errorId?: string;
}>();
</script>

<template>
  <div class="nv-field">
    <label v-if="label != null" class="nv-field__label" :for="controlId"
      >{{ label }}<span v-if="required" class="nv-field__required">{{ requiredLabel }}</span></label
    >
    <slot />
    <span v-if="error" :id="errorId" class="nv-field__error"><Icon name="bang" />{{ error }}</span>
    <span v-if="hint" :id="hintId" class="nv-field__hint">{{ hint }}</span>
  </div>
</template>
