<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';

  /** トースト。置き場所に role="status"（急ぎは role="alert"） */
  let { glass = true, icon = true, role = 'status', class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { glass?: boolean; icon?: boolean } = $props();
</script>

<div {role} class={cx('nv-toast', glass && 'nv-glass', className as string)} {...rest}>{#if icon}<Icon name="check" />{/if}{@render children?.()}</div>
