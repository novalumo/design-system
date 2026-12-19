<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAnchorAttributes } from 'svelte/elements';
  import { cx, type IconName } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';

  type Props = HTMLAnchorAttributes & { icon?: IconName; iconSnippet?: Snippet; current?: boolean };
  /** One IconNav item. Keep the words short */
  let { icon = 'home', iconSnippet, current = false, class: className, children, ...rest }: Props = $props();
</script>

<li><a class={cx('nv-iconnav__link', className as string)} aria-current={current ? 'page' : undefined} {...rest}>{#if iconSnippet}{@render iconSnippet()}{:else}<Icon name={icon} />{/if}<span>{@render children?.()}</span></a></li>
