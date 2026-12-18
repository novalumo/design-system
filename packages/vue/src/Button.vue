<script setup lang="ts">
import { computed } from 'vue';
import { buttonClass, type ButtonVariant, type ControlSize } from '@novalumo/ui-core';
import Arrow from './Arrow.vue';

/** ボタン。href を渡すと <a> になる */
const props = withDefaults(
  defineProps<{
    variant?: ButtonVariant;
    size?: ControlSize;
    block?: boolean;
    /** 末尾に丸い矢印を付ける（「進む」操作だけ） */
    arrow?: boolean;
    /** アイコンだけの丸いボタン。aria-label を必ず付ける */
    iconOnly?: boolean;
    href?: string;
    type?: 'button' | 'submit' | 'reset';
  }>(),
  { variant: 'primary', size: 'md', type: 'button' },
);
const cls = computed(() => buttonClass(props));
</script>

<template>
  <a v-if="href" :href="href" :class="cls"><slot /><Arrow v-if="arrow" /></a>
  <button v-else :type="type" :class="cls"><slot /><Arrow v-if="arrow" /></button>
</template>
