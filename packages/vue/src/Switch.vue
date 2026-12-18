<script setup lang="ts">
/** スイッチ（押すとすぐ反映される設定）。v-model で真偽値を受け渡す。名前は aria-label か aria-labelledby で付ける */
const checked = defineModel<boolean>({ default: false });
</script>

<template>
  <button type="button" role="switch" class="nv-switch" :aria-checked="checked" @click="checked = !checked" />
</template>
