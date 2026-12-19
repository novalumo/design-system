<script setup lang="ts">
import { useMessages } from './locale.ts';
import { computed } from 'vue';
import { paginationItems, paginationSteps } from '@novalumo/ui-core';
import Icon from './Icon.vue';

/** Pagination, with gaps collapsed into “…”. prevNext adds round previous and next arrows at both ends (faded and disabled on the first and last pages) */
const props = withDefaults(
  defineProps<{
    current: number;
    total: number;
    href: (page: number) => string;
    label?: string;
    pageLabel?: (page: number) => string;
    prevNext?: boolean;
    prevLabel?: string;
    nextLabel?: string;
  }>(),
  {
    label: () => useMessages().pagination,
    prevNext: false,
    prevLabel: () => useMessages().prevPage,
    nextLabel: () => useMessages().nextPage,
  },
);
const t = useMessages();
const pageLabelOf = (p: number) => (props.pageLabel ?? t.page)(p);
const items = computed(() => paginationItems(props.current, props.total));
const steps = computed(() => paginationSteps(props.current, props.total));
</script>

<template>
  <nav :aria-label="label">
    <ol class="nv-pagination">
      <template v-if="prevNext">
        <li v-if="steps.prev">
          <a class="nv-pagination__prev" :href="href(steps.prev)" rel="prev" :aria-label="prevLabel"><Icon name="arrow" /></a>
        </li>
        <li v-else aria-hidden="true">
          <span class="nv-pagination__prev"><Icon name="arrow" /></span>
        </li>
      </template>
      <template v-for="item in items" :key="item.type === 'gap' ? item.key : item.page">
        <li v-if="item.type === 'gap'"><span aria-hidden="true">…</span></li>
        <li v-else>
          <a :href="href(item.page)" :aria-current="item.current ? 'page' : undefined" :aria-label="pageLabelOf(item.page)">{{
            item.page
          }}</a>
        </li>
      </template>
      <template v-if="prevNext">
        <li v-if="steps.next">
          <a class="nv-pagination__next" :href="href(steps.next)" rel="next" :aria-label="nextLabel"><Icon name="arrow" /></a>
        </li>
        <li v-else aria-hidden="true">
          <span class="nv-pagination__next"><Icon name="arrow" /></span>
        </li>
      </template>
    </ol>
  </nav>
</template>
