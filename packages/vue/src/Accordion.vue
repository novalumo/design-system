<script setup lang="ts">
/** Disclosure. Works with just <details> and <summary> */
defineProps<{ summary: string; open?: boolean }>();
</script>

<template>
  <details class="nv-accordion" :open="open || undefined">
    <summary>{{ summary }}</summary>
    <div><slot /></div>
  </details>
</template>
