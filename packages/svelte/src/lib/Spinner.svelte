<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** くるくる（読み込み中） */
  let { label = '読み込み中', class: className, ...rest }: HTMLAttributes<HTMLSpanElement> & { label?: string } = $props();
</script>

<span role="status" class={cx('nv-spinner', className as string)} {...rest}><span class="nv-visually-hidden">{label}</span></span>
