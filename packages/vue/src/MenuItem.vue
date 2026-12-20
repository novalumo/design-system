<script setup lang="ts">
import type { IconName } from '@novalumo/ui-core';
import Icon from './Icon.vue';

/** A menu item. icon adds a leading icon; checked makes it one of a set of choices (role="menuitemradio") and true marks the chosen one */
withDefaults(defineProps<{ icon?: IconName; checked?: boolean }>(), { checked: undefined });
</script>

<template>
  <button
    type="button"
    :role="checked === undefined ? 'menuitem' : 'menuitemradio'"
    :aria-checked="checked === undefined ? undefined : checked ? 'true' : 'false'"
    class="nv-menu__item"
  >
    <Icon v-if="icon" :name="icon" /><slot />
  </button>
</template>
