<script setup lang="ts">
/** A large number and unit, with a label below */
defineProps<{ value: string | number; unit?: string; label: string }>();
</script>

<template>
  <div class="nv-stat">
    <span class="nv-stat__value">{{ value }}<small v-if="unit != null">{{ unit }}</small></span>
    <span class="nv-stat__label">{{ label }}</span>
  </div>
</template>
