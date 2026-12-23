<script setup lang="ts">
import type { IconName } from '@novalumo/ui-core';
import Icon from './Icon.vue';

/** Choice card: a radio with a description. v-model gets the chosen value. The icon slot replaces the icon (an emoji and so on), and is decorative */
defineOptions({ inheritAttrs: false });
defineProps<{ title: string; description?: string; value: string; icon?: IconName }>();
const model = defineModel<string>();
</script>

<template>
  <label class="nv-choice">
    <input v-model="model" class="nv-visually-hidden" type="radio" :value="value" v-bind="$attrs" />
    <span v-if="icon || $slots.icon" class="nv-choice__icon" aria-hidden="true"
      ><slot name="icon"><Icon v-if="icon" :name="icon" /></slot
    ></span>
    <strong>{{ title }}</strong>
    <span v-if="description">{{ description }}</span>
  </label>
</template>
