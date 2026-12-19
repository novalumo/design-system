<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** フッターのリンクの列（LinkGroup を並べる） */
  let { label = 'フッター', class: className, children, ...rest }: HTMLAttributes<HTMLElement> & { label?: string } = $props();
</script>

<nav aria-label={label} class={cx('nv-footer__nav', className as string)} {...rest}>{@render children?.()}</nav>
