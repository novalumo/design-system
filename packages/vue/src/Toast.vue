<script setup lang="ts">
import { alertIcon, toastClass, type AlertVariant } from '@novalumo/ui-core';
import Icon from './Icon.vue';

/** Toast: a result that needs no answer. role is status, or alert for danger. Stack several in a ToastGroup */
withDefaults(
  defineProps<{
    glass?: boolean;
    icon?: boolean;
    /** Colour and icon by result. Without it, the ink check */
    variant?: AlertVariant;
    /** Heading above the text */
    title?: string;
    role?: 'status' | 'alert';
  }>(),
  { glass: true, icon: true },
);
</script>

<template>
  <div :role="role ?? (variant === 'danger' ? 'alert' : 'status')" :class="toastClass({ variant, titled: title != null, glass })">
    <Icon v-if="icon" :name="variant ? alertIcon[variant] : 'check'" />
    <div v-if="title != null" class="nv-toast__text">
      <p class="nv-toast__title">{{ title }}</p>
      <span v-if="$slots.default"><slot /></span>
    </div>
    <slot v-else />
  </div>
</template>
