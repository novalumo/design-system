<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, featureIconClass, type FeatureTone, type IconName } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';

  /** Feature: a round icon, heading and description (children). level is the heading level (3 by default) */
  let {
    title,
    icon = 'check',
    iconSnippet,
    tone = '',
    level = 3,
    class: className,
    children,
    ...rest
  }: Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
    title: string;
    icon?: IconName;
    iconSnippet?: Snippet;
    tone?: FeatureTone;
    level?: 2 | 3 | 4;
  } = $props();
</script>

<div class={cx('nv-feature', className as string)} {...rest}><span class={featureIconClass(tone)}>{#if iconSnippet}{@render iconSnippet()}{:else}<Icon name={icon} />{/if}</span><svelte:element this={level === 2 ? 'h2' : level === 4 ? 'h4' : 'h3'} class="nv-heading nv-feature__title">{title}</svelte:element><div class="nv-feature__text">{@render children?.()}</div></div>
