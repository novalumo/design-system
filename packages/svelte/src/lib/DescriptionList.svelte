<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** Description list (company profiles, job postings and so on). Holds DescriptionItems, side by side in a wide container */
  let { class: className, children, ...rest }: HTMLAttributes<HTMLDListElement> = $props();
</script>

<dl class={cx('nv-dl', className as string)} {...rest}>{@render children?.()}</dl>
