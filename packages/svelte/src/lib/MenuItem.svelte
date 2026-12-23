<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
  import { cx, type IconName } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';

  type Props = {
    /** Leading icon */
    icon?: IconName;
    /** Shown instead of the icon */
    iconSnippet?: Snippet;
    /** Makes it one of a set of choices (role="menuitemradio"); true marks the chosen one */
    checked?: boolean;
  } & ((HTMLButtonAttributes & { href?: undefined }) | (HTMLAnchorAttributes & { href: string }));
  /** A menu item. Becomes an <a> when given href, for a choice that leads to another page */
  let { icon, iconSnippet, checked, class: className, children, ...rest }: Props = $props();
  const own = $derived({
    role: checked === undefined ? ('menuitem' as const) : ('menuitemradio' as const),
    'aria-checked': checked === undefined ? undefined : checked ? ('true' as const) : ('false' as const),
    class: cx('nv-menu__item', className as string),
  });
</script>

{#snippet inner()}{#if iconSnippet}{@render iconSnippet()}{:else if icon}<Icon name={icon} />{/if}{@render children?.()}{/snippet}
{#if typeof rest.href === 'string'}<a {...own} {...rest as HTMLAnchorAttributes}>{@render inner()}</a>{:else}<button type="button" {...own} {...rest as HTMLButtonAttributes}>{@render inner()}</button>{/if}
