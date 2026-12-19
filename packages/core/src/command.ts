/**
 * Command palette (a dialog to filter by typing and pick an action with Enter). core builds the inner HTML,
 * and every framework puts the same markup in the outer <dialog class="nv-command">. Filtering and keys are handled by bindCommand
 */
import { getMessages } from './messages.ts';
import { iconPaths } from './icons.ts';

export type CommandItem = {
  value: string;
  label: string;
  /** Group heading. Items with the same group gather where the first one appears */
  group?: string;
  /** Extra text on the right (a shortcut and so on) */
  hint?: string;
  /** Words matched by the filter besides label */
  keywords?: string[];
  disabled?: boolean;
};

export type CommandOptions = {
  /** Prefix for the ids of inner elements */
  id: string;
  items: CommandItem[];
  /** Name of the list */
  label?: string;
  /** Name of the input */
  inputLabel?: string;
  placeholder?: string;
  /** Text shown when nothing matches */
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
  // Items without a group stay as they are; grouped items gather under their heading (in order of first appearance)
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
