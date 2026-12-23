<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, itemListClass, type ItemListVariant } from '@novalumo/ui-core';

  type Props = HTMLAttributes<HTMLElement> & {
    /** rows (the default) or cards, each row on its own surface */
    variant?: ItemListVariant;
    /** Numbers the rows (<ol>), for a ranking */
    ordered?: boolean;
  };
  /** Item list: rows of things a person keeps (bookmarks, files), does (tasks) or ranks. For links to pages, use List */
  let { variant, ordered = false, class: className, children, ...rest }: Props = $props();
</script>

<svelte:element this={ordered ? 'ol' : 'ul'} class={cx(itemListClass({ variant, ordered }), className as string)} {...rest}>{@render children?.()}</svelte:element>
