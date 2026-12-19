<script setup lang="ts">
import Icon from './Icon.vue';

/** 検索欄（虫めがね付き）。<form role="search"> の中に置く。属性は input に渡る */
defineOptions({ inheritAttrs: false });
defineProps<{ label?: string }>();
const model = defineModel<string>();
</script>

<template>
  <div class="nv-search">
    <Icon name="search" />
    <input
      v-bind="$attrs"
      type="search"
      class="nv-input"
      :aria-label="label"
      :value="model"
      @input="model = ($event.target as HTMLInputElement).value"
    />
  </div>
</template>
