<script setup lang="ts">
import { computed } from 'vue';
import { cardClass, type ArrowVariant, type CardTone } from '@novalumo/ui-core';
import Arrow from './Arrow.vue';

/** 色面のカード。区切りは色で付け、枠と影は付けない */
const props = withDefaults(
  defineProps<{
    tone?: CardTone;
    /** 外側の要素。既定は article */
    as?: 'article' | 'section' | 'div' | 'li';
    /** 右下に丸い矢印を出す（カード全体をリンクにするとき） */
    arrow?: boolean | ArrowVariant;
  }>(),
  { tone: '', as: 'article', arrow: false },
);
const arrowVariant = computed<ArrowVariant>(() => (props.arrow === true ? (props.tone === 'ink' ? '' : 'ink') : props.arrow || ''));
</script>

<template>
  <component :is="as" :class="cardClass(tone)"><slot /><Arrow v-if="arrow" :variant="arrowVariant" /></component>
</template>
