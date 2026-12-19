<script lang="ts">
  import { useMessages } from './locale.js';
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { bindNumber, cx } from '@novalumo/ui-core';
  import FieldFrame from './FieldFrame.svelte';
  import Icon from './Icon.svelte';
  import { fieldIds, type FieldOwn } from './field.js';

  const t = useMessages();
  /** 数値の入力欄。両端に増減ボタン（Tab では止まらない。キーボードでは上下キーで増減する）。bind:value で値を受け渡す */
  let {
    label,
    hint,
    error,
    requiredLabel = t.required,
    fieldClass,
    id,
    class: className,
    required,
    decrementLabel = t.decrement,
    incrementLabel = t.increment,
    value = $bindable(),
    ...rest
  }: Omit<HTMLInputAttributes, 'type'> & FieldOwn & { decrementLabel?: string; incrementLabel?: string } = $props();
  const auto = $props.id();
  const f = $derived(fieldIds(id ?? `nv-${auto}`, hint, error));
  let el: HTMLDivElement | undefined = $state();
  $effect(() => (el ? bindNumber(el) : undefined));
</script>

<FieldFrame {...f} {label} {required} {requiredLabel} {hint} {error} class={fieldClass}><div bind:this={el} class="nv-number"><button type="button" class="nv-number__dec" tabindex="-1" aria-label={decrementLabel} aria-controls={f.controlId}><Icon name="minus" /></button><input id={f.controlId} class={cx('nv-input', className as string)} type="number" {required} aria-invalid={error ? true : undefined} aria-describedby={f.describedBy} bind:value {...rest} /><button type="button" class="nv-number__inc" tabindex="-1" aria-label={incrementLabel} aria-controls={f.controlId}><Icon name="plus" /></button></div></FieldFrame>
