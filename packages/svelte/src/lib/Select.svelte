<script lang="ts">
  import { useMessages } from './locale.js';
  import type { HTMLSelectAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';
  import FieldFrame from './FieldFrame.svelte';
  import { fieldIds, type FieldOwn } from './field.js';

  export type SelectOption = { value: string; label: string; disabled?: boolean };
  const t = useMessages();
  /** Select (with label). Pass options, or <option> children. bind:value passes the value */
  let { label, hint, error, requiredLabel = t.required, fieldClass, id, class: className, required, options, value = $bindable(), children, ...rest }: HTMLSelectAttributes & FieldOwn & { options?: SelectOption[] } = $props();
  const auto = $props.id();
  const f = $derived(fieldIds(id ?? `nv-${auto}`, hint, error));
</script>

<FieldFrame {...f} {label} {required} {requiredLabel} {hint} {error} class={fieldClass}><select id={f.controlId} class={cx('nv-input', className as string)} {required} aria-invalid={error ? true : undefined} aria-describedby={f.describedBy} bind:value {...rest}>{#each options ?? [] as o (o.value)}<option value={o.value} disabled={o.disabled}>{o.label}</option>{/each}{@render children?.()}</select></FieldFrame>
