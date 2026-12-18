<script lang="ts">
  import type { HTMLOlAttributes } from 'svelte/elements';
  import { cx, stepAttrs, stepState } from '@novalumo/ui-core';

  export type StepItem = { title: string; description?: string };
  /** 手順。済んだ手順は墨、いまの手順はグラデーションで塗る。current は 1 から */
  let { items, current, class: className, ...rest }: HTMLOlAttributes & { items: StepItem[]; current: number } = $props();
</script>

<ol class={cx('nv-steps', className as string)} {...rest}>{#each items as item, i}<li {...stepAttrs(stepState(i, current))}><span><strong>{item.title}</strong>{#if item.description}<br />{item.description}{/if}</span></li>{/each}</ol>
