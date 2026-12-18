<script setup lang="ts">
import { dotClass, type DotTone } from '@novalumo/ui-core';

/** 点。色は必ず隣の文字と一緒に使う */
withDefaults(defineProps<{ tone?: DotTone }>(), { tone: '' });
</script>

<template>
  <span :class="dotClass(tone)" aria-hidden="true" />
</template>
