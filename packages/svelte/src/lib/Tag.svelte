<script lang="ts">
  import type { HTMLAnchorAttributes, HTMLAttributes } from 'svelte/elements';
  import { cx, type DotTone } from '@novalumo/ui-core';
  import Dot from './Dot.svelte';

  /** タグ: 点 + ことば。分類と状態はこれだけで示す。href を渡すとリンク（タグの一覧へ）になる */
  let { tone = '', class: className, children, ...rest }: (HTMLAttributes<HTMLSpanElement> | HTMLAnchorAttributes) & { tone?: DotTone } = $props();
</script>

{#if typeof (rest as HTMLAnchorAttributes).href === 'string'}<a class={cx('nv-tag', className as string)} {...rest as HTMLAnchorAttributes}><Dot {tone} />{@render children?.()}</a>{:else}<span class={cx('nv-tag', className as string)} {...rest as HTMLAttributes<HTMLSpanElement>}><Dot {tone} />{@render children?.()}</span>{/if}
