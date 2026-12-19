<script setup lang="ts">
import type { DotTone } from '@novalumo/ui-core';
import Dot from './Dot.vue';

/** Tag: a dot plus words, the only way to show category and state. With href it becomes a link (to a tag listing) */
withDefaults(defineProps<{ tone?: DotTone; href?: string }>(), { tone: '', href: undefined });
</script>

<template>
  <a v-if="href" class="nv-tag" :href="href"><Dot :tone="tone" /><slot /></a>
  <span v-else class="nv-tag"><Dot :tone="tone" /><slot /></span>
</template>
