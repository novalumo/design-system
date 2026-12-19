<script setup lang="ts">
import { footerClass, footerTheme, type FooterTone, type FooterVariant } from '@novalumo/ui-core';

/** フッター。variant: columns・simple・centered、tone: ''・muted・ink。下の段は bottom の slot */
withDefaults(defineProps<{ variant?: FooterVariant; tone?: FooterTone }>(), { variant: 'columns', tone: '' });
</script>

<template>
  <footer :class="footerClass(variant, tone)" :data-theme="footerTheme(tone)">
    <slot />
    <div v-if="$slots.bottom" class="nv-footer__bottom"><slot name="bottom" /></div>
  </footer>
</template>
