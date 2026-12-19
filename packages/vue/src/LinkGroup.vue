<script setup lang="ts">
/** Link group (a heading plus LinkGroupItems) */
defineProps<{ title?: string }>();
</script>

<template>
  <div class="nv-linkgroup">
    <p v-if="title" class="nv-linkgroup__title">{{ title }}</p>
    <ul class="nv-linkgroup__list">
      <slot />
    </ul>
  </div>
</template>
