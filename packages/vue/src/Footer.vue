<script setup lang="ts">
import { footerClass, footerTheme, type FooterTone, type FooterVariant } from '@novalumo/ui-core';

/** Footer. variant: columns, simple or centered; tone: '', muted or ink. The bottom row is the bottom slot */
withDefaults(defineProps<{ variant?: FooterVariant; tone?: FooterTone }>(), { variant: 'columns', tone: '' });
</script>

<template>
  <footer :class="footerClass(variant, tone)" :data-theme="footerTheme(tone)">
    <slot />
    <div v-if="$slots.bottom" class="nv-footer__bottom"><slot name="bottom" /></div>
  </footer>
</template>
