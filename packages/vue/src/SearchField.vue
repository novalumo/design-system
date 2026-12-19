<script setup lang="ts">
import Icon from './Icon.vue';

/** Search field (with a magnifier), placed inside <form role="search">. Attributes go to the input */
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
