<script setup lang="ts">
/** Filter chip (a toggle button). selected sets aria-pressed */
const props = withDefaults(defineProps<{ selected?: boolean }>(), { selected: undefined });
</script>

<template>
  <button type="button" class="nv-chip" :aria-pressed="props.selected === undefined ? undefined : props.selected ? 'true' : 'false'">
    <slot />
  </button>
</template>
