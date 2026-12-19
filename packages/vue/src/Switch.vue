<script setup lang="ts">
/** Switch (a setting that applies immediately). v-model passes the boolean. Name it with aria-label or aria-labelledby */
const checked = defineModel<boolean>({ default: false });
</script>

<template>
  <button type="button" role="switch" class="nv-switch" :aria-checked="checked" @click="checked = !checked" />
</template>
