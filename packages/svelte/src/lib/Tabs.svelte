<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, nextTabIndex } from '@novalumo/ui-core';

  export type TabItem = { value: string; label: string; disabled?: boolean; controls?: string };
  type Props = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
    items: TabItem[];
    /** タブの並びの名前 */
    label: string;
    /** 選んでいるタブ。bind:value で受け渡す */
    value?: string;
    onValueChange?: (value: string) => void;
  };
  /** タブ（セグメント）。クリックと左右・Home・End キーで選ぶ */
  let { items, label, value = $bindable(), onValueChange, class: className, ...rest }: Props = $props();
  const buttons: HTMLButtonElement[] = [];
  const current = $derived(value ?? items[0]?.value);

  const select = (i: number) => {
    const item = items[i];
    if (!item || item.disabled) return;
    value = item.value;
    onValueChange?.(item.value);
    buttons[i]?.focus();
  };
  const onkeydown = (e: KeyboardEvent, i: number) => {
    const next = nextTabIndex(e.key, i, items.length);
    if (next === null) return;
    e.preventDefault();
    select(next);
  };
</script>

<div role="tablist" aria-label={label} class={cx('nv-tabs', className as string)} {...rest}>{#each items as item, i (item.value)}<button
      bind:this={buttons[i]}
      type="button"
      role="tab"
      class="nv-tab"
      aria-selected={item.value === current}
      aria-controls={item.controls}
      tabindex={item.value === current ? 0 : -1}
      disabled={item.disabled}
      onclick={() => select(i)}
      onkeydown={(e) => onkeydown(e, i)}>{item.label}</button>{/each}</div>
