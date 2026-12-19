<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** One row: term is the term, children the description */
  let { term, class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { term: string } = $props();
</script>

<div class={cx('nv-dl__row', className as string)} {...rest}><dt class="nv-dl__term">{term}</dt><dd class="nv-dl__desc">{@render children?.()}</dd></div>
