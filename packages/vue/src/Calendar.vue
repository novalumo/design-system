<script setup lang="ts">
import { useMessages } from './locale.ts';
import { computed, onBeforeUnmount, onMounted, ref, useId } from 'vue';
import { bindCalendar, calendarHTML } from '@novalumo/ui-core';

/** Calendar: pick a day from a month grid. v-model gets the chosen day (YYYY-MM-DD). core draws the contents and redraws them when the month changes */
const props = withDefaults(
  defineProps<{
    id?: string;
    month?: string;
    min?: string;
    max?: string;
    today?: string;
    label?: string;
    prevLabel?: string;
    nextLabel?: string;
  }>(),
  { label: () => useMessages().date },
);
const t = useMessages();
const model = defineModel<string>();
const auto = useId();
const cid = computed(() => props.id ?? `nv-${auto}`);
const html = computed(() =>
  calendarHTML({
    id: cid.value,
    value: model.value,
    month: props.month,
    min: props.min,
    max: props.max,
    today: props.today,
    prevLabel: props.prevLabel,
    nextLabel: props.nextLabel,
    locale: t.locale,
  }),
);
const el = ref<HTMLDivElement>();
const onChange = (e: Event) => {
  model.value = (e as CustomEvent<{ value: string }>).detail.value;
};
let unbind: (() => void) | undefined;
onMounted(() => {
  if (!el.value) return;
  unbind = bindCalendar(el.value);
  el.value.addEventListener('nv-change', onChange);
});
onBeforeUnmount(() => {
  unbind?.();
  el.value?.removeEventListener('nv-change', onChange);
});
</script>

<template>
  <!-- The contents are HTML built by core (only from dates and the labels passed in) -->
  <!-- eslint-disable-next-line vue/no-v-html -->
  <div
    :id="cid"
    ref="el"
    class="nv-calendar"
    role="group"
    :aria-label="label"
    :data-nv-value="model"
    :data-nv-month="month"
    :data-nv-min="min"
    :data-nv-max="max"
    :data-nv-today="today"
    :data-nv-prev-label="prevLabel"
    :data-nv-next-label="nextLabel"
    :data-nv-locale="t.locale"
    v-html="html"
  ></div>
</template>
