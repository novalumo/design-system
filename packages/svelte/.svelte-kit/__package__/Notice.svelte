<script lang="ts">
  import type { HTMLAnchorAttributes } from 'svelte/elements';
  import { cx, type DotTone } from '@novalumo/ui-core';
  import Dot from './Dot.svelte';

  /** お知らせの帯。1 行で「点・ことば・リンク」 */
  let { tone = '', more = '詳しく', class: className, children, ...rest }: HTMLAnchorAttributes & { href: string; tone?: DotTone; more?: string } = $props();
</script>

<a class={cx('nv-notice', className as string)} {...rest}><Dot {tone} /><span>{@render children?.()}</span><span class="nv-notice__more">{more}</span></a>
