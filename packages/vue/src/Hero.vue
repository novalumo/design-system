<script setup lang="ts">
import { dotClass, heroClass, type DotTone, type HeroAlign } from '@novalumo/ui-core';

/**
 * ヒーロー: ラベル（点＋ことば）・h1・補足文。slot はそのあとに横に並ぶボタン。
 * 見出しの一部を強めるときは title の slot に <span class="nv-gradient-mark"> を混ぜて渡す。decor でまるとドットの飾りを付ける
 */
withDefaults(defineProps<{ title?: string; eyebrow?: string; tone?: DotTone; lead?: string; align?: HeroAlign; decor?: boolean }>(), {
  tone: 'mint',
  align: 'start',
  decor: false,
});
</script>

<template>
  <section :class="heroClass({ align, decor })">
    <div class="nv-hero__text">
      <span v-if="eyebrow != null" class="nv-tag"><span :class="dotClass(tone)" aria-hidden="true" />{{ eyebrow }}</span>
      <h1 class="nv-heading nv-hero__title"><slot name="title">{{ title }}</slot></h1>
      <p v-if="lead != null" class="nv-hero__lead">{{ lead }}</p>
    </div>
    <slot />
  </section>
</template>
