<script setup lang="ts">
/** Logo and site name at the left of the navbar */
defineProps<{ href: string }>();
</script>

<template>
  <a class="nv-navbar__brand" :href="href"><slot /></a>
</template>
