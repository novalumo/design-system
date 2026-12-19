<script lang="ts">
  import { untrack } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { bindTree, cx, setTreeValue, treeHTML, type TreeNode } from '@novalumo/ui-core';

  type Props = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
    items: TreeNode[];
    label: string;
    /** 選んでいる項目の value（bind:value） */
    value?: string;
    onValueChange?: (value: string) => void;
  };

  /**
   * ツリー: 入れ子の一覧から 1 つを選ぶ。上下で移り、右で開く・左で閉じる。子を持つ項目は開け閉めだけ。
   * 中身は core が描く。開け閉めは DOM に任せ、value が変わっても描き直さずに合わせる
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

<!-- 中身は core が作る HTML（ラベルは core がエスケープする） -->
<div bind:this={el} role="tree" aria-label={label} class={cx('nv-tree', className as string)} data-nv-value={value} {...rest}>{@html html}</div>
