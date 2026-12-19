<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { bindToolbar, cx } from '@novalumo/ui-core';

  /** ツールバー: 操作ボタンの帯。Tab で入るのは 1 つで、中は左右・Home・End で移る。中は Button と ToolbarSeparator */
  let { label, class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { label: string } = $props();
  let el: HTMLDivElement | undefined = $state();
  $effect(() => (el ? bindToolbar(el) : undefined));
</script>

<div bind:this={el} role="toolbar" aria-label={label} class={cx('nv-toolbar', className as string)} {...rest}>{@render children?.()}</div>
