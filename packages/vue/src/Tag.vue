<script setup lang="ts">
import type { DotTone } from '@novalumo/ui-core';
import Dot from './Dot.vue';

/** タグ: 点 + ことば。分類と状態はこれだけで示す。href を渡すとリンク（タグの一覧へ）になる */
withDefaults(defineProps<{ tone?: DotTone; href?: string }>(), { tone: '', href: undefined });
</script>

<template>
  <a v-if="href" class="nv-tag" :href="href"><Dot :tone="tone" /><slot /></a>
  <span v-else class="nv-tag"><Dot :tone="tone" /><slot /></span>
</template>
