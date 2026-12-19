<script lang="ts">
  import { useMessages } from './locale.js';
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { bindPassword, cx } from '@novalumo/ui-core';
  import FieldFrame from './FieldFrame.svelte';
  import Icon from './Icon.svelte';
  import { fieldIds, type FieldOwn } from './field.js';

  const t = useMessages();
  /** Password input with a visibility toggle (named by showLabel, state in aria-pressed). bind:value passes the value */
  let {
    label,
    hint,
    error,
    requiredLabel = t.required,
    fieldClass,
    id,
    class: className,
    required,
    showLabel = t.showPassword,
    value = $bindable(),
    ...rest
  }: Omit<HTMLInputAttributes, 'type'> & FieldOwn & { showLabel?: string } = $props();
  const auto = $props.id();
  const f = $derived(fieldIds(id ?? `nv-${auto}`, hint, error));
  let el: HTMLDivElement | undefined = $state();
  $effect(() => (el ? bindPassword(el) : undefined));
</script>

<FieldFrame {...f} {label} {required} {requiredLabel} {hint} {error} class={fieldClass}><div bind:this={el} class="nv-password"><input id={f.controlId} class={cx('nv-input', className as string)} type="password" {required} aria-invalid={error ? true : undefined} aria-describedby={f.describedBy} bind:value {...rest} /><button type="button" class="nv-password__toggle" aria-label={showLabel} aria-pressed="false" aria-controls={f.controlId}><Icon name="eye" /><Icon name="eye-off" /></button></div></FieldFrame>
