<script lang="ts">
  import type { HTMLOlAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** Timeline. Holds TimelineItems */
  let { class: className, children, ...rest }: HTMLOlAttributes = $props();
</script>

<ol class={cx('nv-timeline', className as string)} {...rest}>{@render children?.()}</ol>
