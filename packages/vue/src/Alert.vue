<script setup lang="ts">
import { alertClass, alertIcon, alertRole, type AlertVariant } from '@novalumo/ui-core';
import Icon from './Icon.vue';

/** Alert: the result of an action, or a caution. The variant is conveyed by colour, icon and heading. Leave title out when one sentence (slot) says it all */
withDefaults(defineProps<{ variant?: AlertVariant; title?: string; role?: string }>(), { variant: 'info' });
</script>

<template>
  <div :class="alertClass(variant)" :role="role ?? alertRole(variant)">
    <Icon :name="alertIcon[variant]" />
    <p v-if="title != null" class="nv-alert__title">{{ title }}</p>
    <span v-if="$slots.default"><slot /></span>
  </div>
</template>
