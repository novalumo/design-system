<script setup lang="ts">
defineProps<{ href: string; current?: boolean }>();
</script>

<template>
  <li>
    <a class="nv-navbar__link" :href="href" :aria-current="current ? 'page' : undefined"><slot /></a>
  </li>
</template>
