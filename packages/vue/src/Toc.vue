<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { bindToc, tocHTML, type TocItem } from '@novalumo/ui-core';

/**
 * Table of contents: links to headings on the page. The current heading follows scrolling with aria-current. core draws the contents.
 * collapsible makes it collapsible (for placing before the content on narrow screens)
 */
const props = withDefaults(defineProps<{ items: TocItem[]; label: string; title?: string; collapsible?: boolean; open?: boolean }>(), {
  title: undefined,
  collapsible: false,
  open: true,
});
const html = computed(() =>
  tocHTML(props.items, { label: props.label, title: props.title, collapsible: props.collapsible, open: props.open }),
);
const el = ref<HTMLElement>();
let unbind: (() => void) | undefined;
onMounted(() => {
  if (el.value) unbind = bindToc(el.value);
});
onBeforeUnmount(() => unbind?.());
</script>

<template>
  <!-- The contents are HTML built by core (core escapes the text) -->
  <!-- eslint-disable-next-line vue/no-v-html -->
  <nav ref="el" class="nv-toc" :aria-label="label" v-html="html"></nav>
</template>
