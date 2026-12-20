<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import { cx, type IconName } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';

  /** A menu item. icon adds a leading icon; checked makes it one of a set of choices (role="menuitemradio") and true marks the chosen one */
  let { icon, checked, class: className, children, ...rest }: HTMLButtonAttributes & { icon?: IconName; checked?: boolean } = $props();
</script>

<button type="button" role={checked === undefined ? 'menuitem' : 'menuitemradio'} aria-checked={checked === undefined ? undefined : checked ? 'true' : 'false'} class={cx('nv-menu__item', className as string)} {...rest}>{#if icon}<Icon name={icon} />{/if}{@render children?.()}</button>
