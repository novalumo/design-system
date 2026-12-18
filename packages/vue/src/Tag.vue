<script setup lang="ts">
import type { DotTone } from '@novalumo/ui-core';
import Dot from './Dot.vue';

/** タグ: 点 + ことば。分類と状態はこれだけで示す */
withDefaults(defineProps<{ tone?: DotTone }>(), { tone: '' });
</script>

<template>
  <span class="nv-tag"><Dot :tone="tone" /><slot /></span>
</template>
