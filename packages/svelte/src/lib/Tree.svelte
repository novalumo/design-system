<script lang="ts">
  import { untrack } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { bindTree, cx, setTreeValue, treeHTML, type TreeNode } from '@novalumo/ui-core';

  type Props = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
    items: TreeNode[];
    label: string;
    /** value of the chosen item (bind:value) */
    value?: string;
    onValueChange?: (value: string) => void;
  };

  /**
   * Tree: pick one item from a nested list. Up and Down move, Right opens, Left closes. Items with children only toggle.
   * core draws the contents. Expansion is left to the DOM, and a changed value is synced without redrawing
   */
  let { items, label, value = $bindable(), onValueChange, class: className, ...rest }: Props = $props();
  const html = $derived(treeHTML(items, untrack(() => value)));
  let el: HTMLDivElement | undefined = $state();
  $effect(() => {
    const v = value;
    void html;
    if (el) setTreeValue(el, v);
  });
  $effect(() => {
    if (!el) return;
    const root = el;
    const off = bindTree(root);
    const onChange = (e: Event) => {
      value = (e as CustomEvent<{ value: string }>).detail.value;
      onValueChange?.(value);
    };
    root.addEventListener('nv-change', onChange);
    return () => {
      off();
      root.removeEventListener('nv-change', onChange);
    };
  });
</script>

<!-- The contents are HTML built by core (core escapes the labels) -->
<div bind:this={el} role="tree" aria-label={label} class={cx('nv-tree', className as string)} data-nv-value={value} {...rest}>{@html html}</div>
