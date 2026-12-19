<script setup lang="ts">
/** 一覧の 1 行。term が項目、slot が内容 */
defineProps<{ term: string }>();
</script>

<template>
  <div class="nv-dl__row">
    <dt class="nv-dl__term">{{ term }}</dt>
    <dd class="nv-dl__desc"><slot /></dd>
  </div>
</template>
