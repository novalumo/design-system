<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** Link group (a heading plus LinkGroupItems) */
  let { title, class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { title?: string } = $props();
</script>

<div class={cx('nv-linkgroup', className as string)} {...rest}>{#if title}<p class="nv-linkgroup__title">{title}</p>{/if}<ul class="nv-linkgroup__list">{@render children?.()}</ul></div>
