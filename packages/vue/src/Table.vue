<script setup lang="ts">
/** Data table. label names the scrolling region; the slot is the table's rows (thead, tbody). Put nv-table__num on number cells */
defineProps<{ label: string }>();
</script>

<template>
  <div class="nv-table" role="region" :aria-label="label" tabindex="0">
    <table>
      <slot />
    </table>
  </div>
</template>
