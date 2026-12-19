<script setup lang="ts">
/** 本文: 中の素の HTML（見出し・段落・リスト・引用・コード・表・画像）を組む。CMS の出力をそのまま入れる。size="lg" は記事向け（18px） */
withDefaults(defineProps<{ size?: 'md' | 'lg' }>(), { size: 'md' });
</script>

<template>
  <div :class="['nv-prose', size === 'lg' && 'nv-prose--lg']"><slot /></div>
</template>
