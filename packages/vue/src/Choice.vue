<script setup lang="ts">
/** Choice card: a radio with a description. v-model gets the chosen value */
defineOptions({ inheritAttrs: false });
defineProps<{ title: string; description?: string; value: string }>();
const model = defineModel<string>();
</script>

<template>
  <label class="nv-choice">
    <input v-model="model" class="nv-visually-hidden" type="radio" :value="value" v-bind="$attrs" />
    <strong>{{ title }}</strong>
    <span v-if="description">{{ description }}</span>
  </label>
</template>
