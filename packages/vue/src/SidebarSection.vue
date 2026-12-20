<script setup lang="ts">
/** A group of SidebarLinks. label is a small heading above them */
defineProps<{ label?: string }>();
</script>

<template>
  <div class="nv-sidebar__section">
    <p v-if="label != null" class="nv-sidebar__label">{{ label }}</p>
    <ul class="nv-sidebar__links">
      <slot />
    </ul>
  </div>
</template>
