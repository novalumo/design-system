<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, type IconName } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';

  /** Empty state: an icon, one line on why it is empty (title), and what to do next (children: a sentence and a Button) */
  let { title, icon, class: className, children, ...rest }: Omit<HTMLAttributes<HTMLDivElement>, 'title'> & { title: string; icon?: IconName } = $props();
</script>

<div class={cx('nv-empty', className as string)} {...rest}>{#if icon}<span class="nv-empty__icon"><Icon name={icon} /></span>{/if}<p class="nv-empty__title">{title}</p><div class="nv-empty__body">{@render children?.()}</div></div>
