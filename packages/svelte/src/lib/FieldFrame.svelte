<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cx } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';

  type Props = {
    controlId: string;
    label?: string;
    required?: boolean | null;
    requiredLabel: string;
    hint?: string;
    hintId?: string;
    error?: string;
    errorId?: string;
    class?: string;
    children: Snippet;
  };
  let { controlId, label, required, requiredLabel, hint, hintId, error, errorId, class: className, children }: Props = $props();
</script>

<div class={cx('nv-field', className)}>{#if label != null}<label class="nv-field__label" for={controlId}>{label}{#if required}<span class="nv-field__required">{requiredLabel}</span>{/if}</label>{/if}{@render children()}{#if error}<span class="nv-field__error" id={errorId}><Icon name="bang" />{error}</span>{/if}{#if hint}<span class="nv-field__hint" id={hintId}>{hint}</span>{/if}</div>
