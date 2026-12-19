<script setup lang="ts">
/** A group of chips */
defineProps<{ label: string }>();
</script>

<template>
  <div role="group" :aria-label="label" class="nv-chips"><slot /></div>
</template>
