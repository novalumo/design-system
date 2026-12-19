<script setup lang="ts">
/** Radio. v-model gets the chosen value. Name the group with <fieldset> and <legend> */
defineOptions({ inheritAttrs: false });
defineProps<{ label: string; value: string }>();
const model = defineModel<string>();
</script>

<template>
  <label class="nv-check"><input v-model="model" type="radio" :value="value" v-bind="$attrs" /><span>{{ label }}</span></label>
</template>
