<script lang="ts">
  import { useMessages } from './locale.js';
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  const t = useMessages();
  /** Spinner (loading) */
  let { label = t.loading, class: className, ...rest }: HTMLAttributes<HTMLSpanElement> & { label?: string } = $props();
</script>

<span role="status" class={cx('nv-spinner', className as string)} {...rest}><span class="nv-visually-hidden">{label}</span></span>
