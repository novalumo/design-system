<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { bindToc, tocHTML, type TocItem } from '@novalumo/ui-core';

/**
 * 目次: ページ内の見出しへのリンク。いまの見出しはスクロールに合わせて aria-current で示す。中身は core が描く。
 * collapsible は開け閉めできる形（狭い画面で本文の前に置く向け）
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
  <!-- 中身は core が作る HTML（ことばは core がエスケープする） -->
  <!-- eslint-disable-next-line vue/no-v-html -->
  <nav ref="el" class="nv-toc" :aria-label="label" v-html="html"></nav>
</template>
