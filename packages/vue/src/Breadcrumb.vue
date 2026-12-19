<script setup lang="ts">
import { useMessages } from './locale.ts';
export type BreadcrumbItem = { label: string; href?: string };

/** Breadcrumbs. The last item is the current page */
withDefaults(defineProps<{ items: BreadcrumbItem[]; label?: string }>(), { label: () => useMessages().breadcrumb });
</script>

<template>
  <nav :aria-label="label">
    <ol class="nv-breadcrumb">
      <li v-for="(item, i) in items" :key="i" :aria-current="i === items.length - 1 ? 'page' : undefined">
        <a v-if="item.href && i !== items.length - 1" class="nv-link" :href="item.href">{{ item.label }}</a>
        <template v-else>{{ item.label }}</template>
      </li>
    </ol>
  </nav>
</template>
