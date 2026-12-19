<script setup lang="ts">
/** One segment (a native radio). v-model gets the chosen value */
defineOptions({ inheritAttrs: false });
defineProps<{ label: string; value: string }>();
const model = defineModel<string>();
</script>

<template>
  <label class="nv-segmented__item"
    ><input v-model="model" class="nv-visually-hidden" type="radio" :value="value" v-bind="$attrs" /><span>{{ label }}</span></label
  >
</template>
