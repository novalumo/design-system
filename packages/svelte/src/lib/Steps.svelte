<script lang="ts">
  import type { HTMLOlAttributes } from 'svelte/elements';
  import { cx, stepAttrs, stepState } from '@novalumo/ui-core';

  export type StepItem = { title: string; description?: string };
  /** Steps. Done steps are filled with ink, the current one with the gradient. current counts from 1 */
  let { items, current, class: className, ...rest }: HTMLOlAttributes & { items: StepItem[]; current: number } = $props();
</script>

<ol class={cx('nv-steps', className as string)} {...rest}>{#each items as item, i}<li {...stepAttrs(stepState(i, current))}><span><strong>{item.title}</strong>{#if item.description}<br />{item.description}{/if}</span></li>{/each}</ol>
