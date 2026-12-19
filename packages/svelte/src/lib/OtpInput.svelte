<script lang="ts">
  import { useMessages } from './locale.js';
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';
  import FieldFrame from './FieldFrame.svelte';
  import { fieldIds, type FieldOwn } from './field.js';

  const t = useMessages();
  /** ワンタイムコードの入力欄。1 つの入力欄なので、貼り付けと SMS の自動入力がそのまま効く。bind:value で値を受け渡す */
  let {
    label,
    hint,
    error,
    requiredLabel = t.required,
    fieldClass,
    id,
    class: className,
    required,
    length = 6,
    value = $bindable(),
    ...rest
  }: Omit<HTMLInputAttributes, 'type' | 'maxlength'> & FieldOwn & { length?: number } = $props();
  const auto = $props.id();
  const f = $derived(fieldIds(id ?? `nv-${auto}`, hint, error));
</script>

<FieldFrame {...f} {label} {required} {requiredLabel} {hint} {error} class={fieldClass}><input id={f.controlId} class={cx('nv-input nv-otp', className as string)} inputmode="numeric" autocomplete="one-time-code" maxlength={length} pattern="[0-9]*" style:--_len={length} {required} aria-invalid={error ? true : undefined} aria-describedby={f.describedBy} bind:value {...rest} /></FieldFrame>
