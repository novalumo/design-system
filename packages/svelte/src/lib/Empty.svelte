<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, type IconName } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';

  /** Empty state: an icon, one line on why it is empty (title), and what to do next (children: a sentence and a Button). iconSnippet replaces the icon */
  let { title, icon, iconSnippet, class: className, children, ...rest }: Omit<HTMLAttributes<HTMLDivElement>, 'title'> & { title: string; icon?: IconName; iconSnippet?: Snippet } = $props();
</script>

<div class={cx('nv-empty', className as string)} {...rest}>{#if iconSnippet || icon}<span class="nv-empty__icon" aria-hidden="true">{#if iconSnippet}{@render iconSnippet()}{:else if icon}<Icon name={icon} />{/if}</span>{/if}<p class="nv-empty__title">{title}</p><div class="nv-empty__body">{@render children?.()}</div></div>
