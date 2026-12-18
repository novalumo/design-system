<script setup lang="ts">
/** 浮いた pill のナビ。label はナビの名前（aria-label） */
withDefaults(defineProps<{ label?: string; glass?: boolean }>(), { label: 'メイン', glass: true });
</script>

<template>
  <nav :aria-label="label" :class="['nv-navbar', glass && 'nv-glass']"><slot /></nav>
</template>
