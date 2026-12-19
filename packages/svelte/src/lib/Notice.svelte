<script lang="ts">
  import { useMessages } from './locale.js';
  import type { HTMLAnchorAttributes } from 'svelte/elements';
  import { cx, type DotTone } from '@novalumo/ui-core';
  import Dot from './Dot.svelte';

  const t = useMessages();
  /** お知らせの帯。1 行で「点・ことば・リンク」 */
  let { tone = '', more = t.more, class: className, children, ...rest }: HTMLAnchorAttributes & { href: string; tone?: DotTone; more?: string } = $props();
</script>

<a class={cx('nv-notice', className as string)} {...rest}><Dot {tone} /><span>{@render children?.()}</span><span class="nv-notice__more">{more}</span></a>
