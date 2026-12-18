<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';
  import FieldFrame from './FieldFrame.svelte';
  import { fieldIds, type FieldOwn } from './field.js';

  /** 1 行の入力欄（ラベル付き）。bind:value で値を受け渡す。その他の属性は入力欄に付く */
  let { label, hint, error, requiredLabel = '必須', fieldClass, id, class: className, required, value = $bindable(), ...rest }: HTMLInputAttributes & FieldOwn = $props();
  const auto = $props.id();
  const f = $derived(fieldIds(id ?? `nv-${auto}`, hint, error));
</script>

<FieldFrame {...f} {label} {required} {requiredLabel} {hint} {error} class={fieldClass}><input id={f.controlId} class={cx('nv-input', className as string)} {required} aria-invalid={error ? true : undefined} aria-describedby={f.describedBy} bind:value {...rest} /></FieldFrame>
