<script setup lang="ts">
/** 開閉。<details> と <summary> だけで動く */
defineProps<{ summary: string; open?: boolean }>();
</script>

<template>
  <details class="nv-accordion" :open="open || undefined">
    <summary>{{ summary }}</summary>
    <div><slot /></div>
  </details>
</template>
