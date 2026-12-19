<script lang="ts">
  import { useMessages } from './locale.js';
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, type IconNavVariant } from '@novalumo/ui-core';

  type Props = HTMLAttributes<HTMLElement> & { label?: string; variant?: IconNavVariant; glass?: boolean; lead?: Snippet };
  const t = useMessages();
  /** アイコン付きのナビ。variant: bottom（画面下に浮くバー）・rail（画面左の縦の列）。中に IconNavLink を 3〜5 個。rail の上に置くものは lead */
  let { label = t.main, variant = 'bottom', glass, lead, class: className, children, ...rest }: Props = $props();
  const isGlass = $derived(glass ?? variant === 'bottom');
</script>

<nav aria-label={label} class={cx('nv-iconnav', `nv-iconnav--${variant}`, isGlass && 'nv-glass', className as string)} {...rest}>{@render lead?.()}<ul>{@render children?.()}</ul></nav>
