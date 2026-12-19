<script setup lang="ts">
/** ナビの左端のロゴ・サイト名 */
defineProps<{ href: string }>();
</script>

<template>
  <a class="nv-navbar__brand" :href="href"><slot /></a>
</template>
