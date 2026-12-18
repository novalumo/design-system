<script lang="ts">
  import type { HTMLAnchorAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';
  import Arrow from './Arrow.svelte';

  /** 一覧の行（行全体がリンク。右に丸い矢印）。meta は上に出す日付やタグ（文字か snippet） */
  let { title, meta, class: className, ...rest }: Omit<HTMLAnchorAttributes, 'title'> & { href: string; title: string; meta?: string | import('svelte').Snippet } = $props();
</script>

<li><a class={cx('nv-list__row', className as string)} {...rest}>{#if meta != null}<span class="nv-meta">{#if typeof meta === 'function'}{@render meta()}{:else}{meta}{/if}</span>{/if}<span class="nv-list__title">{title}</span><Arrow /></a></li>
