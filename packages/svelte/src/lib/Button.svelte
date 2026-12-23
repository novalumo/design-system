<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
  import { buttonClass, cx, type ButtonVariant, type ControlSize } from '@novalumo/ui-core';
  import Arrow from './Arrow.svelte';

  type Common = {
    variant?: ButtonVariant;
    size?: ControlSize;
    block?: boolean;
    /** Adds a trailing round arrow (only for “go forward” actions such as next screen or submit) */
    arrow?: boolean;
    /** Round icon-only button. Always give it an aria-label */
    iconOnly?: boolean;
    /** A short second line under the text */
    note?: string;
    children?: Snippet;
  };
  export type ButtonProps = Common & ((HTMLButtonAttributes & { href?: undefined }) | (HTMLAnchorAttributes & { href: string }));

  /** Button. Becomes an <a> when given href */
  let { variant, size, block, arrow, iconOnly, note, class: className, children, ...rest }: ButtonProps = $props();
  const cls = $derived(cx(buttonClass({ variant, size, block, iconOnly }), className as string | undefined));
</script>

{#if typeof rest.href === 'string'}
  <a class={cls} {...rest as HTMLAnchorAttributes}>{#if note != null}<span class="nv-button__text">{@render children?.()}<small>{note}</small></span>{:else}{@render children?.()}{/if}{#if arrow}<Arrow />{/if}</a>
{:else}
  <button type="button" class={cls} {...rest as HTMLButtonAttributes}>{#if note != null}<span class="nv-button__text">{@render children?.()}<small>{note}</small></span>{:else}{@render children?.()}{/if}{#if arrow}<Arrow />{/if}</button>
{/if}
