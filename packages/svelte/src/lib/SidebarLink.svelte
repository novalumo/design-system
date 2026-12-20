<script lang="ts">
  import type { HTMLAnchorAttributes } from 'svelte/elements';
  import { cx, type IconName } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';

  /** A sidebar link. current marks the current page (aria-current="page") */
  let { icon, current, class: className, children, ...rest }: HTMLAnchorAttributes & { href: string; icon?: IconName; current?: boolean } = $props();
</script>

<li><a class={cx('nv-sidebar__link', className as string)} aria-current={current ? 'page' : undefined} {...rest}>{#if icon}<Icon name={icon} />{/if}{@render children?.()}</a></li>
