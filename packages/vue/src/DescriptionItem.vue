<script setup lang="ts">
/** One row: term is the term, the slot the description */
defineProps<{ term: string }>();
</script>

<template>
  <div class="nv-dl__row">
    <dt class="nv-dl__term">{{ term }}</dt>
    <dd class="nv-dl__desc"><slot /></dd>
  </div>
</template>
