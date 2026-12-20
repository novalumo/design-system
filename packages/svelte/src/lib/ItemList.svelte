<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** Item list: rows of things a person keeps (bookmarks, files). For links to pages, use List */
  let { class: className, children, ...rest }: HTMLAttributes<HTMLUListElement> = $props();
</script>

<ul class={cx('nv-items', className as string)} {...rest}>{@render children?.()}</ul>
