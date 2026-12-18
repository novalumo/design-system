<script setup lang="ts">
import { computed } from 'vue';
import { paginationItems } from '@novalumo/ui-core';

/** ページ送り。間は「…」にまとめる */
const props = withDefaults(
  defineProps<{ current: number; total: number; href: (page: number) => string; label?: string; pageLabel?: (page: number) => string }>(),
  { label: 'ページ送り', pageLabel: (p: number) => `${p} ページ` },
);
const items = computed(() => paginationItems(props.current, props.total));
</script>

<template>
  <nav :aria-label="label">
    <ol class="nv-pagination">
      <template v-for="item in items" :key="item.type === 'gap' ? item.key : item.page">
        <li v-if="item.type === 'gap'"><span aria-hidden="true">…</span></li>
        <li v-else>
          <a :href="href(item.page)" :aria-current="item.current ? 'page' : undefined" :aria-label="pageLabel(item.page)">{{ item.page }}</a>
        </li>
      </template>
    </ol>
  </nav>
</template>
