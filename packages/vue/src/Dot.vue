<script setup lang="ts">
import { dotClass, type DotTone } from '@novalumo/ui-core';

/** Dot. Colour always goes with adjacent text */
withDefaults(defineProps<{ tone?: DotTone }>(), { tone: '' });
</script>

<template>
  <span :class="dotClass(tone)" aria-hidden="true" />
</template>
