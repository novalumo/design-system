<script setup lang="ts">
import { statClass, type IconName } from '@novalumo/ui-core';
import Icon from './Icon.vue';

/**
 * A large number and unit, with a label below. The slot is a note under the label (a comparison and so on),
 * and the icon slot replaces the icon (an emoji and so on)
 */
withDefaults(
  defineProps<{
    value: string | number;
    unit?: string;
    label: string;
    icon?: IconName;
    /** A pill with the icon and the number. The label is only for screen readers */
    inline?: boolean;
  }>(),
  { inline: false },
);
</script>

<template>
  <div :class="statClass(inline)">
    <span v-if="icon || $slots.icon" class="nv-stat__icon" aria-hidden="true"
      ><slot name="icon"><Icon v-if="icon" :name="icon" /></slot
    ></span>
    <span class="nv-stat__value">{{ value }}<small v-if="unit != null">{{ unit }}</small></span>
    <span :class="inline ? 'nv-visually-hidden' : 'nv-stat__label'">{{ label }}</span>
    <span v-if="$slots.default" class="nv-stat__note"><slot /></span>
  </div>
</template>
