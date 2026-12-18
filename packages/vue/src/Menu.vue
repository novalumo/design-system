<script setup lang="ts">
/** メニュー（浮く面） */
withDefaults(defineProps<{ label: string; glass?: boolean }>(), { glass: true });
</script>

<template>
  <div role="menu" :aria-label="label" :class="['nv-menu', glass && 'nv-glass']"><slot /></div>
</template>
