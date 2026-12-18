<script setup lang="ts">
/** 大きな数字と単位、下にラベル */
defineProps<{ value: string | number; unit?: string; label: string }>();
</script>

<template>
  <div class="nv-stat">
    <span class="nv-stat__value">{{ value }}<small v-if="unit != null">{{ unit }}</small></span>
    <span class="nv-stat__label">{{ label }}</span>
  </div>
</template>
