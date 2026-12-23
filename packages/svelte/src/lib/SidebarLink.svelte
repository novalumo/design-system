<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAnchorAttributes } from 'svelte/elements';
  import { cx, type IconName } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';

  /** A sidebar link. current marks the current page (aria-current="page"); iconSnippet replaces the icon */
  let { icon, iconSnippet, current, class: className, children, ...rest }: HTMLAnchorAttributes & { href: string; icon?: IconName; iconSnippet?: Snippet; current?: boolean } = $props();
</script>

<li><a class={cx('nv-sidebar__link', className as string)} aria-current={current ? 'page' : undefined} {...rest}>{#if iconSnippet}{@render iconSnippet()}{:else if icon}<Icon name={icon} />{/if}{@render children?.()}</a></li>
