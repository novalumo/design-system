<script setup lang="ts">
/** 区切り線。label で真ん中に文字 */
defineProps<{ label?: string }>();
</script>

<template>
  <div v-if="label" role="separator" class="nv-divider nv-divider--label"><span>{{ label }}</span></div>
  <hr v-else class="nv-divider" />
</template>
