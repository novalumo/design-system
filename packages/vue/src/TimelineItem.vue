<script setup lang="ts">
import { dotClass, type DotTone } from '@novalumo/ui-core';

/** One timeline entry: a dot, date, heading and body (slot) joined by a vertical line. time is the displayed date, datetime the time element's value */
withDefaults(defineProps<{ title: string; time?: string; datetime?: string; tone?: DotTone }>(), { tone: '' });
</script>

<template>
  <li class="nv-timeline__item">
    <span :class="dotClass(tone)" aria-hidden="true" /><time v-if="time != null" class="nv-meta" :datetime="datetime">{{ time }}</time>
    <p class="nv-timeline__title">{{ title }}</p>
    <div class="nv-timeline__body"><slot /></div>
  </li>
</template>
