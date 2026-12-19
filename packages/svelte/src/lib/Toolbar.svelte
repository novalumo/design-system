<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { bindToolbar, cx } from '@novalumo/ui-core';

  /** Toolbar: a strip of action buttons with one Tab stop; left, right, Home and End move inside. Contains Buttons and ToolbarSeparators */
  let { label, class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { label: string } = $props();
  let el: HTMLDivElement | undefined = $state();
  $effect(() => (el ? bindToolbar(el) : undefined));
</script>

<div bind:this={el} role="toolbar" aria-label={label} class={cx('nv-toolbar', className as string)} {...rest}>{@render children?.()}</div>
