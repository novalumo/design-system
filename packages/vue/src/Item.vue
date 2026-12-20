<script setup lang="ts">
/**
 * One row of an ItemList. The media slot holds a thumbnail or icon on the left, the actions slot buttons on the right,
 * and the default slot goes under the title and meta (tags and so on). href makes the whole row open the link
 */
defineProps<{ title: string; href?: string; meta?: string }>();
</script>

<template>
  <li class="nv-item">
    <span v-if="$slots.media" class="nv-item__media"><slot name="media" /></span>
    <div class="nv-item__body">
      <p class="nv-item__title">
        <a v-if="href != null" class="nv-item__link" :href="href">{{ title }}</a><template v-else>{{ title }}</template>
      </p>
      <p v-if="meta != null || $slots.meta" class="nv-meta"><slot name="meta">{{ meta }}</slot></p>
      <slot />
    </div>
    <div v-if="$slots.actions" class="nv-item__actions"><slot name="actions" /></div>
  </li>
</template>
