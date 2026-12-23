<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAnchorAttributes, HTMLAttributes } from 'svelte/elements';
  import { cx, tagIconClass, type DotTone, type IconName } from '@novalumo/ui-core';
  import Dot from './Dot.svelte';
  import Icon from './Icon.svelte';

  type Props = (HTMLAttributes<HTMLSpanElement> | HTMLAnchorAttributes) & {
    tone?: DotTone;
    /** Shown in a circle of the tone's colour, in place of the dot */
    icon?: IconName;
    /** Shown instead of the icon (an emoji and so on) */
    iconSnippet?: Snippet;
  };
  /** Tag: a dot or an icon plus words, the only way to show category and state. With href it becomes a link (to a tag listing) */
  let { tone = '', icon, iconSnippet, class: className, children, ...rest }: Props = $props();
</script>

{#snippet mark()}{#if iconSnippet || icon}<span class={tagIconClass(tone)} aria-hidden="true">{#if iconSnippet}{@render iconSnippet()}{:else if icon}<Icon name={icon} />{/if}</span>{:else}<Dot {tone} />{/if}{/snippet}

{#if typeof (rest as HTMLAnchorAttributes).href === 'string'}<a class={cx('nv-tag', className as string)} {...rest as HTMLAnchorAttributes}>{@render mark()}{@render children?.()}</a>{:else}<span class={cx('nv-tag', className as string)} {...rest as HTMLAttributes<HTMLSpanElement>}>{@render mark()}{@render children?.()}</span>{/if}
