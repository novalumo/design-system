<script lang="ts">
  import type { HTMLTextareaAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';
  import FieldFrame from './FieldFrame.svelte';
  import { fieldIds, type FieldOwn } from './field.js';

  /** 複数行の入力欄（ラベル付き）。bind:value で値を受け渡す */
  let { label, hint, error, requiredLabel = '必須', fieldClass, id, class: className, required, value = $bindable(), ...rest }: HTMLTextareaAttributes & FieldOwn = $props();
  const auto = $props.id();
  const f = $derived(fieldIds(id ?? `nv-${auto}`, hint, error));
</script>

<FieldFrame {...f} {label} {required} {requiredLabel} {hint} {error} class={fieldClass}><textarea id={f.controlId} class={cx('nv-input', className as string)} {required} aria-invalid={error ? true : undefined} aria-describedby={f.describedBy} bind:value {...rest}></textarea></FieldFrame>
