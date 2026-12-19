/**
 * ツリー（入れ子の一覧から 1 つを選ぶ。WAI-ARIA の tree）。中身の HTML は core が作り、どのフレームワークも同じものを外側の要素に入れる。
 * 開け閉めは bindTree が DOM の aria-expanded を直接切り替える（選んだ値が外から変わっても描き直さず setTreeValue で合わせる）
 */
import { iconPaths } from './icons.ts';

export type TreeNode = {
  label: string;
  /** 選んだときに nv-change で渡す値。子を持つ項目は開け閉めだけで、選ばない */
  value?: string;
  children?: TreeNode[];
  /** 最初から開いておく */
  expanded?: boolean;
  disabled?: boolean;
};

const esc = (s: string): string => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

const CHEVRON = `<svg class="nv-tree__chevron" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${iconPaths.chevron}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>`;

const contains = (node: TreeNode, value: string): boolean => node.value === value || (node.children ?? []).some((c) => contains(c, value));

/** 選んだ項目の上の段はすべて開く。最初に Tab で入る項目は、選んだ項目か一番上の項目 */
export const treeHTML = (nodes: TreeNode[], value?: string | null): string => {
  const hasValue = value != null && nodes.some((n) => contains(n, value));
  let first = true;
  const item = (n: TreeNode): string => {
    const parent = (n.children?.length ?? 0) > 0;
    const expanded = parent && (n.expanded || (value != null && contains(n, value)));
    const focus = hasValue ? !parent && n.value === value : first;
    first = false;
    const attrs = [
      'role="treeitem"',
      'class="nv-tree__item"',
      `tabindex="${focus ? 0 : -1}"`,
      parent ? `aria-expanded="${expanded}"` : `aria-selected="${n.value != null && n.value === value}"`,
      n.value != null ? `data-value="${esc(n.value)}"` : '',
      n.disabled ? 'aria-disabled="true"' : '',
    ].filter(Boolean);
    const group = parent ? `<div role="group" class="nv-tree__group">${n.children!.map(item).join('')}</div>` : '';
    return `<div ${attrs.join(' ')}><span class="nv-tree__label">${parent ? CHEVRON : ''}${esc(n.label)}</span>${group}</div>`;
  };
  return nodes.map(item).join('');
};

const items = (root: Element) => [...root.querySelectorAll<HTMLElement>('[role="treeitem"]')];

/** 閉じた項目の中にない（目に見えている）項目を上から順に */
export const visibleTreeItems = (root: Element): HTMLElement[] =>
  items(root).filter((el) => {
    for (let p = el.parentElement?.closest('[role="treeitem"]'); p && root.contains(p); p = p.parentElement?.closest('[role="treeitem"]'))
      if (p.getAttribute('aria-expanded') !== 'true') return false;
    return true;
  });

/** Tab で入る項目を 1 つにする */
export const focusTreeItem = (root: Element, target: HTMLElement, move = true): void => {
  for (const el of items(root)) el.setAttribute('tabindex', el === target ? '0' : '-1');
  if (move) target.focus();
};

/** 外から選んだ値に合わせる。上の段を開き、Tab で入る項目もそこにする */
export const setTreeValue = (root: HTMLElement, value: string | null | undefined): void => {
  root.setAttribute('data-nv-value', value ?? '');
  let picked: HTMLElement | undefined;
  for (const el of items(root)) {
    if (!el.hasAttribute('aria-selected')) continue;
    const on = value != null && el.getAttribute('data-value') === value;
    el.setAttribute('aria-selected', String(on));
    if (on) picked = el;
  }
  if (!picked) return;
  for (let p = picked.parentElement?.closest('[role="treeitem"]'); p && root.contains(p); p = p.parentElement?.closest('[role="treeitem"]'))
    p.setAttribute('aria-expanded', 'true');
  focusTreeItem(root, picked, false);
};
