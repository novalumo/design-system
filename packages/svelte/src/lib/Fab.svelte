<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import { cx, type IconName } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';

  type Props = HTMLButtonAttributes & { label: string; icon?: IconName; iconSnippet?: Snippet; extended?: boolean; href?: string };
  /** FAB (the most important action on the screen). extended shows the text too */
  let { label, icon = 'plus', iconSnippet, extended = false, href, class: className, ...rest }: Props = $props();
  const cls = $derived(cx('nv-fab', extended && 'nv-fab--extended', className as string));
</script>

{#if href}<a class={cls} {href} aria-label={extended ? undefined : label}>{#if iconSnippet}{@render iconSnippet()}{:else}<Icon name={icon} />{/if}{#if extended}<span>{label}</span>{/if}</a>{:else}<button type="button" class={cls} aria-label={extended ? undefined : label} {...rest}>{#if iconSnippet}{@render iconSnippet()}{:else}<Icon name={icon} />{/if}{#if extended}<span>{label}</span>{/if}</button>{/if}
