<script setup lang="ts">
/** ラジオ。v-model に選んだ value が入る。まとまりは <fieldset> と <legend> で名前を付ける */
defineOptions({ inheritAttrs: false });
defineProps<{ label: string; value: string }>();
const model = defineModel<string>();
</script>

<template>
  <label class="nv-check"><input v-model="model" type="radio" :value="value" v-bind="$attrs" /><span>{{ label }}</span></label>
</template>
