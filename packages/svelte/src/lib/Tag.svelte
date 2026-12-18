<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, type DotTone } from '@novalumo/ui-core';
  import Dot from './Dot.svelte';

  /** タグ: 点 + ことば。分類と状態はこれだけで示す */
  let { tone = '', class: className, children, ...rest }: HTMLAttributes<HTMLSpanElement> & { tone?: DotTone } = $props();
</script>

<span class={cx('nv-tag', className as string)} {...rest}><Dot {tone} />{@render children?.()}</span>
