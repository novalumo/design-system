<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { cx, type IconName } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';

  type Props = Omit<HTMLInputAttributes, 'type' | 'title'> & {
    title: string;
    description?: string;
    /** Defaults to radio */
    type?: 'radio' | 'checkbox';
    icon?: IconName;
    /** Shown instead of the icon (an emoji and so on). Decorative */
    iconSnippet?: Snippet;
    /** The chosen value (bind:group), or a list of them for checkboxes */
    group?: unknown;
  };
  /** Choice card: a radio (or checkbox) with a description */
  let { title, description, type = 'radio', icon, iconSnippet, value, group = $bindable(), checked = $bindable(), class: className, onchange, ...rest }: Props = $props();
  // Not the native bind:group: it needs a fixed type, and it would clear checked when group isn't used
  const on = $derived(group === undefined ? checked : Array.isArray(group) ? group.includes(value) : group === value);
</script>

<label class={cx('nv-choice', className as string)}><input
    class="nv-visually-hidden"
    {type}
    {value}
    checked={on}
    onchange={(e) => {
      const next = e.currentTarget.checked;
      if (Array.isArray(group)) group = next ? [...group, value] : group.filter((v) => v !== value);
      else if (type === 'radio') group = value;
      checked = next;
      onchange?.(e);
    }}
    {...rest} />{#if iconSnippet || icon}<span class="nv-choice__icon" aria-hidden="true">{#if iconSnippet}{@render iconSnippet()}{:else if icon}<Icon name={icon} />{/if}</span>{/if}<strong>{title}</strong>{#if description}<span>{description}</span>{/if}</label>
