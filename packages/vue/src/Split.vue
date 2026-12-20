<script setup lang="ts">
import { splitClass } from '@novalumo/ui-core';

/** Split: two children side by side (text and Media), stacked when narrow. reverse puts the second child on the left */
withDefaults(defineProps<{ reverse?: boolean }>(), { reverse: false });
</script>

<template>
  <div :class="splitClass(reverse)">
    <div class="nv-split__inner"><slot /></div>
  </div>
</template>
