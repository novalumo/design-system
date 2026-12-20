<script lang="ts">
  import { untrack } from 'svelte';
  import { useMessages } from './locale.js';
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { bindTagInput, cx, joinTags, normalizeTags, setTagInputValue, splitTags, tagListHTML, tagSuggestionsHTML } from '@novalumo/ui-core';
  import FieldFrame from './FieldFrame.svelte';
  import { fieldIds, type FieldOwn } from './field.js';

  type Props = Omit<HTMLInputAttributes, 'value' | 'name'> &
    FieldOwn & {
      /** The chosen tags (bind:value) */
      value?: string[];
      /** When a tag is added or removed */
      onValueChange?: (value: string[]) => void;
      /** Tags offered as one-press buttons under the input */
      suggestions?: string[];
      /** Sends one form value per tag under this name */
      name?: string;
      suggestionsLabel?: string;
      /** Name of a tag's remove button. {tag} is replaced with the tag */
      removeLabel?: string;
      /** Name of a suggestion's add button. {tag} is replaced with the tag */
      addLabel?: string;
    };

  const t = useMessages();
  /**
   * Tag input: Enter or a comma adds what was typed, Backspace in an empty input removes the last tag, × removes and suggestions add.
   * core draws the tags and suggestions, and a changed value is synced without redrawing the input
   */
  let {
    label,
    hint,
    error,
    requiredLabel = t.required,
    fieldClass,
    id,
    class: className,
    required,
    value = $bindable(),
    onValueChange,
    suggestions = [],
    name,
    suggestionsLabel = t.suggestions,
    removeLabel = t.removeTag,
    addLabel = t.addTag,
    ...rest
  }: Props = $props();
  const auto = $props.id();
  const f = $derived(fieldIds(id ?? `nv-${auto}`, hint, error));
  // The first render draws the lists; later changes are synced by the effect so the input keeps focus
  const first = untrack(() => normalizeTags(value ?? []));
  const html = untrack(() => {
    const labels = { remove: removeLabel, add: addLabel };
    return { list: tagListHTML(first, labels, name), sug: tagSuggestionsHTML(first, suggestions, labels) };
  });
  let el: HTMLDivElement | undefined = $state();
  $effect(() => {
    const v = value;
    void [joinTags(suggestions), name, removeLabel, addLabel];
    if (el) setTagInputValue(el, v ?? splitTags(el.getAttribute('data-nv-value')));
  });
  $effect(() => {
    if (!el) return;
    const root = el;
    const off = bindTagInput(root);
    const onChange = (e: Event) => {
      value = (e as CustomEvent<{ value: string[] }>).detail.value;
      onValueChange?.(value);
    };
    root.addEventListener('nv-change', onChange);
    return () => {
      off();
      root.removeEventListener('nv-change', onChange);
    };
  });
</script>

<!-- The lists are HTML built by core (core escapes the tags) -->
<FieldFrame {...f} {label} {required} {requiredLabel} {hint} {error} class={fieldClass}><div bind:this={el} class="nv-taginput" data-nv-value={joinTags(value ? normalizeTags(value) : first)} data-nv-suggestions={joinTags(suggestions)} data-nv-name={name} data-nv-remove={removeLabel} data-nv-add={addLabel}><ul class="nv-taginput__list">{@html html.list}</ul><input id={f.controlId} class={cx('nv-input', className as string)} autocomplete="off" aria-invalid={error ? true : undefined} aria-describedby={f.describedBy} {...rest} /><div class="nv-taginput__suggestions" role="group" aria-label={suggestionsLabel}>{@html html.sug}</div></div></FieldFrame>
