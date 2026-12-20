<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** A group of SidebarLinks. label is a small heading above them */
  let { label, class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { label?: string } = $props();
</script>

<div class={cx('nv-sidebar__section', className as string)} {...rest}>{#if label != null}<p class="nv-sidebar__label">{label}</p>{/if}<ul class="nv-sidebar__links">{@render children?.()}</ul></div>
