<script setup lang="ts">
import { featureGridClass } from '@novalumo/ui-core';

/** Lists features. The number of columns follows the container width. divided separates them with hairlines */
withDefaults(defineProps<{ divided?: boolean }>(), { divided: false });
</script>

<template>
  <div :class="featureGridClass(divided)"><slot /></div>
</template>
