/**
 * Tree (pick one item from a nested list; WAI-ARIA tree). core builds the inner HTML, and every framework puts the same markup in the outer element.
 * bindTree toggles aria-expanded in the DOM directly (when the value changes from outside, setTreeValue syncs it without redrawing)
 */
import { iconPaths } from './icons.ts';

export type TreeNode = {
  label: string;
  /** The value passed with nv-change when chosen. Items with children only toggle and are never chosen */
  value?: string;
  children?: TreeNode[];
  /** Start open */
  expanded?: boolean;
  disabled?: boolean;
};

const esc = (s: string): string => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

const CHEVRON = `<svg class="nv-tree__chevron" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${iconPaths.chevron}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>`;

const contains = (node: TreeNode, value: string): boolean => node.value === value || (node.children ?? []).some((c) => contains(c, value));

/** Every level above the chosen item is open. The first Tab stop is the chosen item, or the top item */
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

/** The items not inside a closed item (the visible ones), from the top */
export const visibleTreeItems = (root: Element): HTMLElement[] =>
  items(root).filter((el) => {
    for (let p = el.parentElement?.closest('[role="treeitem"]'); p && root.contains(p); p = p.parentElement?.closest('[role="treeitem"]'))
      if (p.getAttribute('aria-expanded') !== 'true') return false;
    return true;
  });

/** Keep a single Tab stop */
export const focusTreeItem = (root: Element, target: HTMLElement, move = true): void => {
  for (const el of items(root)) el.setAttribute('tabindex', el === target ? '0' : '-1');
  if (move) target.focus();
};

/** Sync to a value chosen from outside: open the levels above and make it the Tab stop */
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
