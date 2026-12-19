<script setup lang="ts">
/** セグメント: 1 つだけ選ぶ短い選択肢の並び。中に Segment を置き、同じ v-model で束ねる（矢印キーで選べる） */
defineProps<{ label: string }>();
</script>

<template>
  <div role="radiogroup" :aria-label="label" class="nv-segmented"><slot /></div>
</template>
