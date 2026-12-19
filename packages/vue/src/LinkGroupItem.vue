<script setup lang="ts">
/** One LinkGroup row. description is small text underneath */
defineProps<{ href: string; current?: boolean; description?: string }>();
</script>

<template>
  <li>
    <a class="nv-linkgroup__link" :href="href" :aria-current="current ? 'page' : undefined"
      ><span><slot /></span><span v-if="description" class="nv-linkgroup__desc">{{ description }}</span></a
    >
  </li>
</template>
