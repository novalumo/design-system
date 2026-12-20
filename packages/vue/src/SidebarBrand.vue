<script setup lang="ts">
/** The app's logo and name at the top of the sidebar */
defineProps<{ href: string }>();
</script>

<template>
  <a class="nv-sidebar__brand" :href="href"><slot /></a>
</template>
