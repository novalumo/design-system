<script setup lang="ts">
import { itemListClass, type ItemListVariant } from '@novalumo/ui-core';

/** Item list: rows of things a person keeps (bookmarks, files), does (tasks) or ranks. For links to pages, use List */
defineProps<{
  /** rows (the default) or cards, each row on its own surface */
  variant?: ItemListVariant;
  /** Numbers the rows (<ol>), for a ranking */
  ordered?: boolean;
}>();
</script>

<template>
  <component :is="ordered ? 'ol' : 'ul'" :class="itemListClass({ variant, ordered })">
    <slot />
  </component>
</template>
