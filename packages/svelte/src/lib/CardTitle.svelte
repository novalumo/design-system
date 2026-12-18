<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  type Props = HTMLAttributes<HTMLHeadingElement> & {
    /** 見出しのレベル。既定は 3 */
    level?: 2 | 3 | 4;
    /** 渡すとカード全体がこのリンクになる */
    href?: string;
  };
  let { level = 3, href, class: className, children, ...rest }: Props = $props();
</script>

<svelte:element this={`h${level}`} class={cx('nv-card__title', className as string)} {...rest}>{#if href}<a class="nv-card__link" {href}>{@render children?.()}</a>{:else}{@render children?.()}{/if}</svelte:element>
