<script setup lang="ts">
/** 絞り込みのチップ（切り替えボタン）。selected で aria-pressed を付ける */
const props = withDefaults(defineProps<{ selected?: boolean }>(), { selected: undefined });
</script>

<template>
  <button type="button" class="nv-chip" :aria-pressed="props.selected === undefined ? undefined : props.selected ? 'true' : 'false'">
    <slot />
  </button>
</template>
