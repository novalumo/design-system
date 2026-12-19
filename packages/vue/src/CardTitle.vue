<script setup lang="ts">
/** Card heading. With href, the whole card becomes this link */
withDefaults(defineProps<{ level?: 2 | 3 | 4; href?: string }>(), { level: 3 });
</script>

<template>
  <component :is="`h${level}`" class="nv-card__title"
    ><a v-if="href" class="nv-card__link" :href="href"><slot /></a><slot v-else
  /></component>
</template>
