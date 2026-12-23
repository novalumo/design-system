<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, statClass, type IconName } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';

  type Props = HTMLAttributes<HTMLDivElement> & {
    value: string | number;
    unit?: string;
    label: string;
    icon?: IconName;
    /** Shown instead of the icon (an emoji and so on) */
    iconSnippet?: Snippet;
    /** A pill with the icon and the number. The label is only for screen readers */
    inline?: boolean;
  };
  /** A large number and unit, with a label below. children are a note under the label (a comparison and so on) */
  let { value, unit, label, icon, iconSnippet, inline = false, class: className, children, ...rest }: Props = $props();
</script>

<div class={cx(statClass(inline), className as string)} {...rest}>{#if iconSnippet || icon}<span class="nv-stat__icon" aria-hidden="true">{#if iconSnippet}{@render iconSnippet()}{:else if icon}<Icon name={icon} />{/if}</span>{/if}<span class="nv-stat__value">{value}{#if unit != null}<small>{unit}</small>{/if}</span><span class={inline ? 'nv-visually-hidden' : 'nv-stat__label'}>{label}</span>{#if children}<span class="nv-stat__note">{@render children()}</span>{/if}</div>
