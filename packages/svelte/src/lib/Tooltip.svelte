<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { bindTooltip, cx } from '@novalumo/ui-core';

  /** ツールチップ。中のボタンなどに aria-describedby="同じ id" を付ける。Esc で隠せる */
  let { id, text, class: className, children, ...rest }: HTMLAttributes<HTMLSpanElement> & { id: string; text: string } = $props();
  let el: HTMLSpanElement | undefined = $state();
  $effect(() => (el ? bindTooltip(el) : undefined));
</script>

<span bind:this={el} class={cx('nv-tooltip', className as string)} {...rest}>{@render children?.()}<span role="tooltip" {id} class="nv-tooltip__bubble">{text}</span></span>
