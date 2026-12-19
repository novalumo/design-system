<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** 特長を並べる。置いた場所の幅に合わせて列の数が変わる */
  let { class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> = $props();
</script>

<div class={cx('nv-feature-grid', className as string)} {...rest}>{@render children?.()}</div>
