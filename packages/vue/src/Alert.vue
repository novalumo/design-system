<script setup lang="ts">
import { alertClass, alertIcon, alertRole, type AlertVariant } from '@novalumo/ui-core';
import Icon from './Icon.vue';

/** アラート: 操作の結果や注意。種類は色・アイコン・見出しで伝える */
withDefaults(defineProps<{ variant?: AlertVariant; title: string; role?: string }>(), { variant: 'info' });
</script>

<template>
  <div :class="alertClass(variant)" :role="role ?? alertRole(variant)">
    <Icon :name="alertIcon[variant]" />
    <p class="nv-alert__title">{{ title }}</p>
    <span v-if="$slots.default"><slot /></span>
  </div>
</template>
