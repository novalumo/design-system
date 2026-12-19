<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** リンクのまとまり（見出し + LinkGroupItem の並び） */
  let { title, class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { title?: string } = $props();
</script>

<div class={cx('nv-linkgroup', className as string)} {...rest}>{#if title}<p class="nv-linkgroup__title">{title}</p>{/if}<ul class="nv-linkgroup__list">{@render children?.()}</ul></div>
