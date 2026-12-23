<script setup lang="ts">
import { tagIconClass, type DotTone, type IconName } from '@novalumo/ui-core';
import Dot from './Dot.vue';
import Icon from './Icon.vue';

/** Tag: a dot or an icon plus words, the only way to show category and state. With href it becomes a link (to a tag listing). The icon slot replaces the icon (an emoji and so on) */
withDefaults(
  defineProps<{
    tone?: DotTone;
    /** Shown in a circle of the tone's colour, in place of the dot */
    icon?: IconName;
    href?: string;
  }>(),
  { tone: '', icon: undefined, href: undefined },
);
</script>

<template>
  <a v-if="href" class="nv-tag" :href="href">
    <span v-if="icon || $slots.icon" :class="tagIconClass(tone)" aria-hidden="true"
      ><slot name="icon"><Icon v-if="icon" :name="icon" /></slot></span
    ><Dot v-else :tone="tone" /><slot />
  </a>
  <span v-else class="nv-tag">
    <span v-if="icon || $slots.icon" :class="tagIconClass(tone)" aria-hidden="true"
      ><slot name="icon"><Icon v-if="icon" :name="icon" /></slot></span
    ><Dot v-else :tone="tone" /><slot />
  </span>
</template>
