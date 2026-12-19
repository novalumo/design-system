<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** Prose: typesets the plain HTML inside (headings, paragraphs, lists, quotes, code, tables, images). Put CMS output in as is. size="lg" is for articles (18px) */
  let { size = 'md', class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { size?: 'md' | 'lg' } = $props();
</script>

<div class={cx('nv-prose', size === 'lg' && 'nv-prose--lg', className as string)} {...rest}>{@render children?.()}</div>
