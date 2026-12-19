<script lang="ts">
  import { useMessages } from './locale.js';
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  const t = useMessages();
  /** SNS のアイコンの並び */
  let { label = t.social, class: className, children, ...rest }: HTMLAttributes<HTMLUListElement> & { label?: string } = $props();
</script>

<ul aria-label={label} class={cx('nv-social', className as string)} {...rest}>{@render children?.()}</ul>
