/**
 * 書いたままの nv- の HTML に動きを付ける。@novalumo/ui-web と Astro の部品が使う。
 * React・Vue などの部品は自分で動きを持つので、同じ要素に重ねて使わない
 */
import {
  bindCalendar,
  bindToolbar,
  bindTree,
  bindCommand,
  bindToc,
  bindCarousel,
  bindCombobox,
  bindDropdown,
  bindMenu,
  bindNumber,
  bindPassword,
  bindPopover,
  bindTooltip,
  isBackdropClick,
  syncSlider,
} from './behavior.ts';
import { nextTabIndex } from './logic.ts';

export type EnhanceOptions = {
  /** 動かすスイッチ。既定は `.nv-switch[role="switch"]` */
  switch?: string;
  /** 動かすタブの並び。既定は `.nv-tabs[role="tablist"]` */
  tabs?: string;
  /** あとから足された要素（Ajax・ページ遷移）にも付ける。既定は true */
  observe?: boolean;
};

const DEFAULTS = { switch: '.nv-switch[role="switch"]', tabs: '.nv-tabs[role="tablist"]' };

type Binder = { selector: string; bind: (el: Element) => () => void };
const BINDERS: Binder[] = [
  { selector: 'details.nv-dropdown', bind: (el) => bindDropdown(el as HTMLDetailsElement) },
  { selector: '.nv-tooltip', bind: (el) => bindTooltip(el as HTMLElement) },
  { selector: '.nv-carousel', bind: (el) => bindCarousel(el as HTMLElement) },
  { selector: '.nv-popover[popover]', bind: (el) => bindPopover(el as HTMLElement) },
  { selector: '.nv-menu', bind: (el) => bindMenu(el as HTMLElement) },
  { selector: '.nv-password', bind: (el) => bindPassword(el as HTMLElement) },
  { selector: '.nv-number', bind: (el) => bindNumber(el as HTMLElement) },
  { selector: '.nv-combobox', bind: (el) => bindCombobox(el as HTMLElement) },
  { selector: '.nv-calendar', bind: (el) => bindCalendar(el as HTMLElement) },
  { selector: '.nv-toolbar', bind: (el) => bindToolbar(el as HTMLElement) },
  { selector: '.nv-tree', bind: (el) => bindTree(el as HTMLElement) },
  { selector: 'dialog.nv-command', bind: (el) => bindCommand(el as HTMLElement) },
  { selector: '.nv-toc', bind: (el) => bindToc(el as HTMLElement) },
];

const running = new WeakMap<Document, () => void>();

/**
 * 文書に動きを付け、外す関数を返す。同じ文書に 2 回呼んでも 1 回ぶんしか付けない
 */
export const enhance = (doc: Document = document, options: EnhanceOptions = {}): (() => void) => {
  const existing = running.get(doc);
  if (existing) return existing;

  const sel = { ...DEFAULTS, ...options };
  const tabSel = `${sel.tabs} [role="tab"]`;

  const selectTab = (list: Element, tab: HTMLButtonElement) => {
    if (tab.disabled) return;
    for (const t of list.querySelectorAll<HTMLButtonElement>('[role="tab"]')) {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = t.getAttribute('aria-controls');
      if (panel) doc.getElementById(panel)?.toggleAttribute('hidden', !on);
    }
    tab.focus();
    list.dispatchEvent(new CustomEvent('nv-change', { bubbles: true, detail: { value: tab.dataset.value } }));
  };

  const onClick = (e: MouseEvent) => {
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;

    const sw = target.closest<HTMLButtonElement>(sel.switch);
    if (sw) {
      if (sw.disabled) return;
      const checked = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', String(checked));
      sw.dispatchEvent(new CustomEvent('nv-change', { bubbles: true, detail: { checked } }));
      return;
    }

    const tab = target.closest<HTMLButtonElement>(tabSel);
    const list = tab?.closest(sel.tabs);
    if (tab && list) {
      selectTab(list, tab);
      return;
    }

    const opener = target.closest<HTMLElement>('[data-nv-dialog-open]');
    if (opener) {
      const d = doc.getElementById(opener.dataset.nvDialogOpen ?? '');
      if (d instanceof HTMLDialogElement && !d.open) {
        d.showModal();
        opener.setAttribute('aria-expanded', 'true');
        d.addEventListener('close', () => opener.setAttribute('aria-expanded', 'false'), { once: true });
      }
      return;
    }
    if (target instanceof HTMLDialogElement && target.classList.contains('nv-drawer') && isBackdropClick(target, e)) {
      target.close();
      return;
    }
    target.closest('[data-nv-dialog-close]')?.closest('dialog')?.close();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const tab = e.target instanceof Element ? e.target.closest<HTMLButtonElement>(tabSel) : null;
    const list = tab?.closest(sel.tabs);
    if (!tab || !list) return;
    const tabs = [...list.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    const next = nextTabIndex(e.key, tabs.indexOf(tab), tabs.length);
    if (next === null) return;
    e.preventDefault();
    selectTab(list, tabs[next]!);
  };

  const onInput = (e: Event) => {
    if (e.target instanceof HTMLInputElement && e.target.classList.contains('nv-slider')) syncSlider(e.target);
  };

  // 要素ごとに付ける動き（外のクリックや大きさの変化を見るもの）。外された要素の分は外す
  const bound = new Map<Element, () => void>();
  const scan = (root: ParentNode) => {
    for (const { selector, bind } of BINDERS) {
      if (root instanceof Element && root.matches(selector) && !bound.has(root)) bound.set(root, bind(root));
      for (const el of root.querySelectorAll(selector)) if (!bound.has(el)) bound.set(el, bind(el));
    }
  };
  const sweep = () => {
    for (const [el, off] of bound) {
      if (el.isConnected) continue;
      off();
      bound.delete(el);
    }
  };

  doc.addEventListener('click', onClick);
  doc.addEventListener('keydown', onKeyDown);
  doc.addEventListener('input', onInput);
  scan(doc);

  let observer: MutationObserver | undefined;
  const View = doc.defaultView;
  if (options.observe !== false && View && 'MutationObserver' in View) {
    observer = new View.MutationObserver((records) => {
      let removed = false;
      for (const r of records) {
        for (const n of r.addedNodes) if (n.nodeType === 1) scan(n as Element);
        if (r.removedNodes.length) removed = true;
      }
      if (removed) sweep();
    });
    observer.observe(doc.documentElement, { childList: true, subtree: true });
  }

  const stop = () => {
    observer?.disconnect();
    doc.removeEventListener('click', onClick);
    doc.removeEventListener('keydown', onKeyDown);
    doc.removeEventListener('input', onInput);
    for (const off of bound.values()) off();
    bound.clear();
    running.delete(doc);
  };
  running.set(doc, stop);
  return stop;
};
