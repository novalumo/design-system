<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** 本文: 中の素の HTML（見出し・段落・リスト・引用・コード・表・画像）を組む。CMS の出力をそのまま入れる。size="lg" は記事向け（18px） */
  let { size = 'md', class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { size?: 'md' | 'lg' } = $props();
</script>

<div class={cx('nv-prose', size === 'lg' && 'nv-prose--lg', className as string)} {...rest}>{@render children?.()}</div>
