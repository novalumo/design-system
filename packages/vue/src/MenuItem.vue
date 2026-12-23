<script setup lang="ts">
import type { IconName } from '@novalumo/ui-core';
import Icon from './Icon.vue';

/**
 * A menu item. icon adds a leading icon; checked makes it one of a set of choices (role="menuitemradio") and true marks the chosen one.
 * With href it becomes an <a>, for a choice that leads to another page. The icon slot replaces the icon
 */
withDefaults(defineProps<{ icon?: IconName; checked?: boolean; href?: string }>(), { checked: undefined });
</script>

<template>
  <component
    :is="href != null ? 'a' : 'button'"
    :type="href != null ? undefined : 'button'"
    :href="href"
    :role="checked === undefined ? 'menuitem' : 'menuitemradio'"
    :aria-checked="checked === undefined ? undefined : checked ? 'true' : 'false'"
    class="nv-menu__item"
  >
    <slot name="icon"><Icon v-if="icon" :name="icon" /></slot><slot />
  </component>
</template>
