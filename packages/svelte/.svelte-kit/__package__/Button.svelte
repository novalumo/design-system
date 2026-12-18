<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
  import { buttonClass, cx, type ButtonVariant, type ControlSize } from '@novalumo/ui-core';
  import Arrow from './Arrow.svelte';

  type Common = {
    variant?: ButtonVariant;
    size?: ControlSize;
    block?: boolean;
    /** 末尾に丸い矢印を付ける（次の画面へ・送信へなど「進む」操作だけ） */
    arrow?: boolean;
    /** アイコンだけの丸いボタン。aria-label を必ず付ける */
    iconOnly?: boolean;
    children?: Snippet;
  };
  export type ButtonProps = Common & ((HTMLButtonAttributes & { href?: undefined }) | (HTMLAnchorAttributes & { href: string }));

  /** ボタン。href を渡すと <a> になる */
  let { variant, size, block, arrow, iconOnly, class: className, children, ...rest }: ButtonProps = $props();
  const cls = $derived(cx(buttonClass({ variant, size, block, iconOnly }), className as string | undefined));
</script>

{#if typeof rest.href === 'string'}
  <a class={cls} {...rest as HTMLAnchorAttributes}>{@render children?.()}{#if arrow}<Arrow />{/if}</a>
{:else}
  <button type="button" class={cls} {...rest as HTMLButtonAttributes}>{@render children?.()}{#if arrow}<Arrow />{/if}</button>
{/if}
