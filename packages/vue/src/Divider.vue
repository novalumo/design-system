<script setup lang="ts">
/** Divider. label puts text in the middle */
defineProps<{ label?: string }>();
</script>

<template>
  <div v-if="label" role="separator" class="nv-divider nv-divider--label"><span>{{ label }}</span></div>
  <hr v-else class="nv-divider" />
</template>
