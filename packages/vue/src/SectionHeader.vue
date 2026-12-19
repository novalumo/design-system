<script setup lang="ts">
/** セクションの見出し: 見出し・補足文。slot は右に寄せる操作（「すべて見る」の Button など）。level は見出しの段（既定は 2） */
withDefaults(defineProps<{ title: string; level?: 2 | 3; lead?: string }>(), { level: 2 });
</script>

<template>
  <div class="nv-section-header">
    <div class="nv-section-header__text">
      <component :is="level === 3 ? 'h3' : 'h2'" class="nv-heading nv-section-header__title">{{ title }}</component>
      <p v-if="lead != null" class="nv-section-header__lead">{{ lead }}</p>
    </div>
    <slot />
  </div>
</template>
