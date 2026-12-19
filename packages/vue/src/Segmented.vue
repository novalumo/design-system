<script setup lang="ts">
/** Segmented: a row of short single-choice options. Put Segments inside, grouped by the same v-model (arrow keys choose) */
defineProps<{ label: string }>();
</script>

<template>
  <div role="radiogroup" :aria-label="label" class="nv-segmented"><slot /></div>
</template>
