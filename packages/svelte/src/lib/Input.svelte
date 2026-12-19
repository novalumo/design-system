<script lang="ts">
  import { useMessages } from './locale.js';
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';
  import FieldFrame from './FieldFrame.svelte';
  import { fieldIds, type FieldOwn } from './field.js';

  const t = useMessages();
  /** Single-line input (with label). bind:value passes the value. Other attributes go on the input */
  let { label, hint, error, requiredLabel = t.required, fieldClass, id, class: className, required, value = $bindable(), ...rest }: HTMLInputAttributes & FieldOwn = $props();
  const auto = $props.id();
  const f = $derived(fieldIds(id ?? `nv-${auto}`, hint, error));
</script>

<FieldFrame {...f} {label} {required} {requiredLabel} {hint} {error} class={fieldClass}><input id={f.controlId} class={cx('nv-input', className as string)} {required} aria-invalid={error ? true : undefined} aria-describedby={f.describedBy} bind:value {...rest} /></FieldFrame>
