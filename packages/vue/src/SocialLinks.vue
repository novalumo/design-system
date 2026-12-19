<script setup lang="ts">
/** SNS のアイコンの並び */
withDefaults(defineProps<{ label?: string }>(), { label: 'SNS' });
</script>

<template>
  <ul :aria-label="label" class="nv-social">
    <slot />
  </ul>
</template>
