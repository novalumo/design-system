<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** 項目と内容の一覧（会社概要・募集要項など）。中は DescriptionItem。置いた場所が広ければ横に並ぶ */
  let { class: className, children, ...rest }: HTMLAttributes<HTMLDListElement> = $props();
</script>

<dl class={cx('nv-dl', className as string)} {...rest}>{@render children?.()}</dl>
