<script lang="ts">
  import { useMessages } from './locale.js';
  import type { HTMLTextareaAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';
  import FieldFrame from './FieldFrame.svelte';
  import { fieldIds, type FieldOwn } from './field.js';

  const t = useMessages();
  /** Multi-line input (with label). bind:value passes the value */
  let { label, hint, error, requiredLabel = t.required, fieldClass, id, class: className, required, value = $bindable(), ...rest }: HTMLTextareaAttributes & FieldOwn = $props();
  const auto = $props.id();
  const f = $derived(fieldIds(id ?? `nv-${auto}`, hint, error));
</script>

<FieldFrame {...f} {label} {required} {requiredLabel} {hint} {error} class={fieldClass}><textarea id={f.controlId} class={cx('nv-input', className as string)} {required} aria-invalid={error ? true : undefined} aria-describedby={f.describedBy} bind:value {...rest}></textarea></FieldFrame>
