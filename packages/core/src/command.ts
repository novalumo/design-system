/**
 * コマンドパレット（打って絞り込み、Enter で操作を選ぶダイアログ）。中身の HTML は core が作り、
 * どのフレームワークも同じものを外側の <dialog class="nv-command"> に入れる。絞り込みとキー操作は bindCommand が行う
 */
import { getMessages } from './messages.ts';
import { iconPaths } from './icons.ts';

export type CommandItem = {
  value: string;
  label: string;
  /** 見出しでまとめる名前。同じ名前の項目は最初に出た位置にまとめる */
  group?: string;
  /** 右に出す補足（ショートカットなど） */
  hint?: string;
  /** 絞り込みで label のほかに当てることば */
  keywords?: string[];
  disabled?: boolean;
};

export type CommandOptions = {
  /** 中の要素の id の頭 */
  id: string;
  items: CommandItem[];
  /** 一覧の名前 */
  label?: string;
  /** 入力欄の名前 */
  inputLabel?: string;
  placeholder?: string;
  /** 当てはまる項目がないときの文 */
  emptyText?: string;
  /** Language of the default names and text (`en` by default) */
  locale?: string | null;
};

const esc = (s: string): string => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

const SEARCH = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${iconPaths.search}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>`;

export const commandHTML = (o: CommandOptions): string => {
  const t = getMessages(o.locale);
  const id = esc(o.id);
  let n = 0;
  const option = (it: CommandItem) => {
    const attrs = [
      `id="${id}-opt-${n++}"`,
      'role="option"',
      'class="nv-command__item"',
      `data-value="${esc(it.value)}"`,
      'aria-selected="false"',
      it.keywords?.length ? `data-keywords="${esc(it.keywords.join(' '))}"` : '',
      it.disabled ? 'aria-disabled="true"' : '',
    ].filter(Boolean);
    const hint = it.hint ? `<span class="nv-command__hint">${esc(it.hint)}</span>` : '';
    return `<div ${attrs.join(' ')}><span class="nv-command__label">${esc(it.label)}</span>${hint}</div>`;
  };
  // 見出しのない項目はそのまま、ある項目は見出しごとにまとめる（並びは最初に出た順）
  const blocks: { group?: string; items: CommandItem[] }[] = [];
  for (const it of o.items) {
    const block = it.group == null ? undefined : blocks.find((b) => b.group === it.group);
    if (block) block.items.push(it);
    else blocks.push({ group: it.group, items: [it] });
  }
  let g = 0;
  const list = blocks
    .map((b) => {
      if (b.group == null) return b.items.map(option).join('');
      const hid = `${id}-group-${g++}`;
      return `<div role="group" class="nv-command__group" aria-labelledby="${hid}"><div id="${hid}" class="nv-command__heading">${esc(b.group)}</div>${b.items.map(option).join('')}</div>`;
    })
    .join('');
  return (
    `<div class="nv-command__search">${SEARCH}<input id="${id}-input" class="nv-command__input" role="combobox" aria-expanded="true" aria-controls="${id}-list" aria-autocomplete="list" autocomplete="off" aria-label="${esc(o.inputLabel ?? t.searchCommands)}"${o.placeholder ? ` placeholder="${esc(o.placeholder)}"` : ''}></div>` +
    `<div id="${id}-list" role="listbox" class="nv-command__list" aria-label="${esc(o.label ?? t.commands)}">${list}</div>` +
    `<p class="nv-command__empty" hidden>${esc(o.emptyText ?? t.noResults)}</p>`
  );
};
