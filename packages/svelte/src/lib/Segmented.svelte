<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** セグメント: 1 つだけ選ぶ短い選択肢の並び。中に Segment を置き、同じ bind:group で束ねる（矢印キーで選べる） */
  let { label, class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { label: string } = $props();
</script>

<div role="radiogroup" aria-label={label} class={cx('nv-segmented', className as string)} {...rest}>{@render children?.()}</div>
