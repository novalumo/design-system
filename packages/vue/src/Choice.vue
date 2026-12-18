<script setup lang="ts">
/** 選択カード: 説明を添えて選ばせるラジオ。v-model に選んだ value が入る */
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
