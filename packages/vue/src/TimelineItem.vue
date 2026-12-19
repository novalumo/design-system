<script setup lang="ts">
import { dotClass, type DotTone } from '@novalumo/ui-core';

/** タイムラインの 1 件。点・日時・見出し・本文（slot）を縦の線でつなぐ。time は見せる日時、datetime は time 要素の値 */
withDefaults(defineProps<{ title: string; time?: string; datetime?: string; tone?: DotTone }>(), { tone: '' });
</script>

<template>
  <li class="nv-timeline__item">
    <span :class="dotClass(tone)" aria-hidden="true" /><time v-if="time != null" class="nv-meta" :datetime="datetime">{{ time }}</time>
    <p class="nv-timeline__title">{{ title }}</p>
    <div class="nv-timeline__body"><slot /></div>
  </li>
</template>
