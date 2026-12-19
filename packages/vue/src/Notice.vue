<script setup lang="ts">
import { useMessages } from './locale.ts';
import type { DotTone } from '@novalumo/ui-core';
import Dot from './Dot.vue';

/** お知らせの帯。1 行で「点・ことば・リンク」 */
withDefaults(defineProps<{ href: string; tone?: DotTone; more?: string }>(), { tone: '', more: () => useMessages().more });
</script>

<template>
  <a class="nv-notice" :href="href"
    ><Dot :tone="tone" /><span><slot /></span><span class="nv-notice__more">{{ more }}</span></a
  >
</template>
