<script setup lang="ts">
/** チップの並び */
defineProps<{ label: string }>();
</script>

<template>
  <div role="group" :aria-label="label" class="nv-chips"><slot /></div>
</template>
