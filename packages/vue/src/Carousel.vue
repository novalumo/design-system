<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { bindCarousel } from '@novalumo/ui-core';
import Icon from './Icon.vue';

/** カルーセル。中に CarouselItem を並べる。自動では送らない（ボタン・横スクロール・左右キー） */
withDefaults(defineProps<{ label: string; per?: number; prevLabel?: string; nextLabel?: string }>(), {
  per: 3,
  prevLabel: '前へ',
  nextLabel: '次へ',
});
const el = ref<HTMLElement>();
let unbind: (() => void) | undefined;
onMounted(() => {
  if (el.value) unbind = bindCarousel(el.value);
});
onBeforeUnmount(() => unbind?.());
</script>

<template>
  <section ref="el" class="nv-carousel" aria-roledescription="カルーセル" :aria-label="label" :style="`--_per: ${per}`">
    <div class="nv-carousel__controls">
      <button type="button" class="nv-carousel__prev" :aria-label="prevLabel"><Icon name="arrow" /></button
      ><button type="button" class="nv-carousel__next" :aria-label="nextLabel"><Icon name="arrow" /></button>
    </div>
    <div class="nv-carousel__track" tabindex="0"><slot /></div>
  </section>
</template>
