<script setup lang="ts">
import { useMessages } from './locale.ts';
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { bindTagInput, joinTags, normalizeTags, setTagInputValue, splitTags, tagListHTML, tagSuggestionsHTML } from '@novalumo/ui-core';
import FieldFrame from './FieldFrame.vue';
import { useField } from './useField.ts';

/**
 * Tag input: Enter or a comma adds what was typed, Backspace in an empty input removes the last tag, × removes and suggestions add. v-model gets the tags.
 * core draws the tags and suggestions, and a changed value is synced without redrawing the input
 */
defineOptions({ inheritAttrs: false });
const props = withDefaults(
  defineProps<{
    label: string;
    hint?: string;
    error?: string;
    required?: boolean;
    requiredLabel?: string;
    id?: string;
    /** Tags offered as one-press buttons under the input */
    suggestions?: string[];
    /** Sends one form value per tag under this name */
    name?: string;
    suggestionsLabel?: string;
    /** Name of a tag's remove button. {tag} is replaced with the tag */
    removeLabel?: string;
    /** Name of a suggestion's add button. {tag} is replaced with the tag */
    addLabel?: string;
  }>(),
  {
    requiredLabel: () => useMessages().required,
    suggestions: () => [],
    suggestionsLabel: () => useMessages().suggestions,
    removeLabel: () => useMessages().removeTag,
    addLabel: () => useMessages().addTag,
  },
);
const model = defineModel<string[]>();
const f = useField(props);
const labels = computed(() => ({ remove: props.removeLabel, add: props.addLabel }));
// The first render draws the lists; later changes are synced in the watch so the input keeps focus
const first = normalizeTags(model.value ?? []);
const listHTML = tagListHTML(first, labels.value, props.name);
const sugHTML = tagSuggestionsHTML(first, props.suggestions, labels.value);
const el = ref<HTMLDivElement>();
watch(
  [model, () => joinTags(props.suggestions), () => props.name, labels],
  ([v]) => {
    if (el.value) setTagInputValue(el.value, v ?? splitTags(el.value.getAttribute('data-nv-value')));
  },
  { flush: 'post' },
);
const onChange = (e: Event) => {
  model.value = (e as CustomEvent<{ value: string[] }>).detail.value;
};
let unbind: (() => void) | undefined;
onMounted(() => {
  if (!el.value) return;
  unbind = bindTagInput(el.value);
  el.value.addEventListener('nv-change', onChange);
});
onBeforeUnmount(() => {
  unbind?.();
  el.value?.removeEventListener('nv-change', onChange);
});
</script>

<template>
  <FieldFrame
    :control-id="f.controlId.value"
    :label="label"
    :required="required"
    :required-label="requiredLabel"
    :hint="hint"
    :hint-id="f.hintId.value"
    :error="error"
    :error-id="f.errorId.value"
  >
    <!-- The lists are HTML built by core (core escapes the tags) -->
    <div
      ref="el"
      class="nv-taginput"
      :data-nv-value="joinTags(model ? normalizeTags(model) : first)"
      :data-nv-suggestions="joinTags(suggestions)"
      :data-nv-name="name"
      :data-nv-remove="removeLabel"
      :data-nv-add="addLabel"
    >
      <!-- eslint-disable-next-line vue/no-v-html -->
      <ul class="nv-taginput__list" v-html="listHTML"></ul>
      <input
        :id="f.controlId.value"
        class="nv-input"
        autocomplete="off"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="f.describedBy.value"
        v-bind="$attrs"
      />
      <!-- eslint-disable-next-line vue/no-v-html -->
      <div class="nv-taginput__suggestions" role="group" :aria-label="suggestionsLabel" v-html="sugHTML"></div>
    </div>
  </FieldFrame>
</template>
