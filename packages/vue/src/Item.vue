<script setup lang="ts">
import { itemClass } from '@novalumo/ui-core';
import Icon from './Icon.vue';
import { useMessages } from './locale.ts';

/**
 * One row of an ItemList. The media slot holds a thumbnail or icon on the left, the actions slot buttons on the right,
 * and the default slot goes under the title and meta (tags and so on)
 */
withDefaults(
  defineProps<{
    title: string;
    /** Makes the whole row open this link (the actions stay pressable) */
    href?: string;
    /** @press makes the whole row a button */
    onPress?: () => void;
    /** With @press, the row can't be pressed */
    disabled?: boolean;
    /** Finished: a check takes the place of media */
    done?: boolean;
    /** Text after the title that tells screen readers it is finished */
    doneLabel?: string;
    /** The reader's own row, or the one being shown (aria-current) */
    current?: boolean;
    /** The figure on the right (points, a count). Or the value slot */
    value?: string | number;
    /** Source, date and so on, under the title. Or the meta slot */
    meta?: string;
  }>(),
  { done: false, doneLabel: () => useMessages().done },
);
</script>

<template>
  <li :class="itemClass(done)" :aria-current="current ? 'true' : undefined">
    <span v-if="done" class="nv-item__media"><Icon name="check" /></span>
    <span v-else-if="$slots.media" class="nv-item__media"><slot name="media" /></span>
    <div class="nv-item__body">
      <p class="nv-item__title">
        <a v-if="href != null" class="nv-item__link" :href="href"
          >{{ title }}<span v-if="done" class="nv-visually-hidden">{{ doneLabel }}</span></a
        ><button v-else-if="onPress" type="button" class="nv-item__link" :disabled="disabled" @click="onPress()">
          {{ title }}<span v-if="done" class="nv-visually-hidden">{{ doneLabel }}</span></button
        ><template v-else>{{ title }}<span v-if="done" class="nv-visually-hidden">{{ doneLabel }}</span></template>
      </p>
      <p v-if="meta != null || $slots.meta" class="nv-meta"><slot name="meta">{{ meta }}</slot></p>
      <slot />
    </div>
    <span v-if="value != null || $slots.value" class="nv-item__value"><slot name="value">{{ value }}</slot></span>
    <div v-if="$slots.actions" class="nv-item__actions"><slot name="actions" /></div>
  </li>
</template>
