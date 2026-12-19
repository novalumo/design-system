<script setup lang="ts">
/** Checkbox. v-model passes the boolean. Other attributes go on the input */
defineOptions({ inheritAttrs: false });
defineProps<{ label: string }>();
const checked = defineModel<boolean>({ default: false });
</script>

<template>
  <label class="nv-check"><input v-model="checked" type="checkbox" v-bind="$attrs" /><span>{{ label }}</span></label>
</template>
