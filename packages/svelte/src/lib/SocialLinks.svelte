<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** SNS のアイコンの並び */
  let { label = 'SNS', class: className, children, ...rest }: HTMLAttributes<HTMLUListElement> & { label?: string } = $props();
</script>

<ul aria-label={label} class={cx('nv-social', className as string)} {...rest}>{@render children?.()}</ul>
