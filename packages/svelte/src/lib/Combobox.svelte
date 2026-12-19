<script lang="ts">
  import { useMessages } from './locale.js';
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { bindCombobox, cx } from '@novalumo/ui-core';
  import FieldFrame from './FieldFrame.svelte';
  import { fieldIds, type FieldOwn } from './field.js';

  type Option = { value: string; label: string; disabled?: boolean };
  type Props = Omit<HTMLInputAttributes, 'value'> &
    FieldOwn & {
      options: Option[];
      /** value of the chosen suggestion (bind:value). The input shows the suggestion's text */
      value?: string;
      /** When a suggestion is chosen */
      onValueChange?: (value: string) => void;
      /** Accessible name of the suggestion list */
      listLabel?: string;
    };

  const t = useMessages();
  /** Combobox: type and pick a suggestion. Only suggestions containing the typed text show; Up, Down and Enter choose */
  let { label, hint, error, requiredLabel = t.required, fieldClass, id, class: className, required, options, value = $bindable(), onValueChange, listLabel = t.suggestions, ...rest }: Props = $props();
  const auto = $props.id();
  const f = $derived(fieldIds(id ?? `nv-${auto}`, hint, error));
  const selectedLabel = $derived(options.find((o) => o.value === value)?.label);
  let el: HTMLDivElement | undefined = $state();
  $effect(() => {
    if (!el) return;
    const root = el;
    const off = bindCombobox(root);
    const onChange = (e: Event) => {
      value = (e as CustomEvent<{ value: string }>).detail.value;
      onValueChange?.(value);
    };
    root.addEventListener('nv-change', onChange);
    return () => {
      off();
      root.removeEventListener('nv-change', onChange);
    };
  });
</script>

<FieldFrame {...f} {label} {required} {requiredLabel} {hint} {error} class={fieldClass}><div bind:this={el} class="nv-combobox"><input id={f.controlId} class={cx('nv-input', className as string)} role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="{f.controlId}-list" autocomplete="off" value={selectedLabel} {required} aria-invalid={error ? true : undefined} aria-describedby={f.describedBy} {...rest} /><div id="{f.controlId}-list" role="listbox" class="nv-combobox__list" aria-label={listLabel} hidden>{#each options as o, i (o.value)}<div id="{f.controlId}-opt-{i}" role="option" class="nv-combobox__option" data-value={o.value} aria-selected={o.value === value ? 'true' : 'false'} aria-disabled={o.disabled ? 'true' : undefined}>{o.label}</div>{/each}</div></div></FieldFrame>
