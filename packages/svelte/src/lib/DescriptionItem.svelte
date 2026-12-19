<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** 一覧の 1 行。term が項目、children が内容 */
  let { term, class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { term: string } = $props();
</script>

<div class={cx('nv-dl__row', className as string)} {...rest}><dt class="nv-dl__term">{term}</dt><dd class="nv-dl__desc">{@render children?.()}</dd></div>
