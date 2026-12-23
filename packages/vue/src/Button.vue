<script setup lang="ts">
import { computed } from 'vue';
import { buttonClass, type ButtonVariant, type ControlSize } from '@novalumo/ui-core';
import Arrow from './Arrow.vue';

/** Button. Becomes an <a> when given href */
const props = withDefaults(
  defineProps<{
    variant?: ButtonVariant;
    size?: ControlSize;
    block?: boolean;
    /** Adds a trailing round arrow (only for “go forward” actions) */
    arrow?: boolean;
    /** Round icon-only button. Always give it an aria-label */
    iconOnly?: boolean;
    /** A short second line under the text */
    note?: string;
    href?: string;
    type?: 'button' | 'submit' | 'reset';
  }>(),
  { variant: 'primary', size: 'md', type: 'button' },
);
const cls = computed(() => buttonClass(props));
</script>

<template>
  <a v-if="href" :href="href" :class="cls"
    ><span v-if="note != null" class="nv-button__text"><slot /><small>{{ note }}</small></span
    ><slot v-else /><Arrow v-if="arrow"
  /></a>
  <button v-else :type="type" :class="cls">
    <span v-if="note != null" class="nv-button__text"><slot /><small>{{ note }}</small></span
    ><slot v-else /><Arrow v-if="arrow" />
  </button>
</template>
