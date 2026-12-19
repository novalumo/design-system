<script setup lang="ts">
import { computed } from 'vue';
import { cardClass, type ArrowVariant, type CardTone } from '@novalumo/ui-core';
import Arrow from './Arrow.vue';

/** Colour-surface card, separated by colour with no border or shadow */
const props = withDefaults(
  defineProps<{
    tone?: CardTone;
    /** Outer element. Defaults to article */
    as?: 'article' | 'section' | 'div' | 'li';
    /** Shows a round arrow at the bottom right (when the whole card is a link) */
    arrow?: boolean | ArrowVariant;
  }>(),
  { tone: '', as: 'article', arrow: false },
);
const arrowVariant = computed<ArrowVariant>(() => (props.arrow === true ? (props.tone === 'ink' ? '' : 'ink') : props.arrow || ''));
</script>

<template>
  <component :is="as" :class="cardClass(tone)"><slot /><Arrow v-if="arrow" :variant="arrowVariant" /></component>
</template>
