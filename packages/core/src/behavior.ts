/**
 * Browser behaviour. Each framework's components call these on mount and clean up with the returned function
 */
import { nextTabIndex } from './logic.ts';
import { focusTreeItem, setTreeValue, visibleTreeItems } from './tree.ts';
import { joinTags, nextTags, setTagInputValue, splitTags } from './taginput.ts';
import { addMonths, calendarHTML, calendarKeyTarget, calendarOptionsFrom, calendarState } from './calendar.ts';

/**
 * Navbar dropdown (<details class="nv-dropdown">).
 * Closes on an outside click, Esc or focus leaving it; opening one closes the others in the same navbar
 */
const bindDropdownRaw = (details: HTMLDetailsElement): (() => void) => {
  const doc = details.ownerDocument;
  const close = () => {
    details.open = false;
  };
  const onPointerDown = (e: PointerEvent) => {
    if (details.open && !details.contains(e.target as Node)) close();
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'Escape' || !details.open) return;
    close();
    details.querySelector('summary')?.focus();
  };
  const onFocusOut = (e: FocusEvent) => {
    if (details.open && e.relatedTarget instanceof Node && !details.contains(e.relatedTarget)) close();
  };
  const onToggle = () => {
    if (!details.open) {
      delete details.dataset.nvAlign;
      return;
    }
    const panel = details.querySelector<HTMLElement>('.nv-dropdown__panel');
    const view = doc.defaultView;
    if (panel && view && !details.classList.contains('nv-dropdown--mega') && panel.getBoundingClientRect().right > view.innerWidth - 8) {
      details.dataset.nvAlign = 'end';
    }
    const nav = details.closest('nav') ?? doc;
    for (const other of nav.querySelectorAll<HTMLDetailsElement>('details.nv-dropdown[open]')) if (other !== details) other.open = false;
  };
  doc.addEventListener('pointerdown', onPointerDown);
  details.addEventListener('keydown', onKeyDown);
  details.addEventListener('focusout', onFocusOut);
  details.addEventListener('toggle', onToggle);
  return () => {
    doc.removeEventListener('pointerdown', onPointerDown);
    details.removeEventListener('keydown', onKeyDown);
    details.removeEventListener('focusout', onFocusOut);
    details.removeEventListener('toggle', onToggle);
  };
};

/** Closes the drawer when its backdrop (the <dialog> itself) is clicked, not when the panel inside is */
export const isBackdropClick = (dialog: HTMLDialogElement, e: MouseEvent): boolean => {
  if (e.target !== dialog) return false;
  const r = dialog.getBoundingClientRect();
  return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
};

/** Keeps the fill of a slider (<input type="range" class="nv-slider">) in step with its value */
export const syncSlider = (input: HTMLInputElement): void => {
  const min = Number(input.min || 0);
  const max = Number(input.max || 100);
  const pct = max === min ? 0 : Math.min(100, Math.max(0, ((Number(input.value) - min) / (max - min)) * 100));
  input.style.setProperty('--_pct', `${pct}%`);
};

/**
 * Tooltip (<span class="nv-tooltip">). Esc hides it while shown; it comes back once the pointer or focus leaves (WCAG 1.4.13)
 */
const bindTooltipRaw = (wrap: HTMLElement): (() => void) => {
  const doc = wrap.ownerDocument;
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && (wrap.matches(':hover') || wrap.contains(doc.activeElement))) wrap.dataset.nvDismissed = '';
  };
  const reset = () => {
    delete wrap.dataset.nvDismissed;
  };
  doc.addEventListener('keydown', onKeyDown);
  wrap.addEventListener('pointerleave', reset);
  wrap.addEventListener('focusout', reset);
  return () => {
    doc.removeEventListener('keydown', onKeyDown);
    wrap.removeEventListener('pointerleave', reset);
    wrap.removeEventListener('focusout', reset);
  };
};

/**
 * Carousel (<section class="nv-carousel">). The previous and next buttons move by one view and are disabled at the ends.
 * Moving is horizontal scrolling (scroll-snap), so fingers, trackpads and the keyboard (left/right with focus inside) work too
 */
const bindCarouselRaw = (root: HTMLElement): (() => void) => {
  const track = root.querySelector<HTMLElement>('.nv-carousel__track');
  const prev = root.querySelector<HTMLButtonElement>('.nv-carousel__prev');
  const next = root.querySelector<HTMLButtonElement>('.nv-carousel__next');
  if (!track) return () => {};
  const update = () => {
    const max = track.scrollWidth - track.clientWidth - 1;
    if (prev) prev.disabled = track.scrollLeft <= 0;
    if (next) next.disabled = track.scrollLeft >= max;
  };
  const go = (dir: 1 | -1) => () => track.scrollBy({ left: dir * track.clientWidth * 0.9 });
  const onPrev = go(-1);
  const onNext = go(1);
  prev?.addEventListener('click', onPrev);
  next?.addEventListener('click', onNext);
  track.addEventListener('scroll', update, { passive: true });
  const view = root.ownerDocument.defaultView;
  view?.addEventListener('resize', update);
  update();
  return () => {
    prev?.removeEventListener('click', onPrev);
    next?.removeEventListener('click', onNext);
    track.removeEventListener('scroll', update);
    view?.removeEventListener('resize', update);
  };
};

const attrValue = (s: string) => s.replace(/["\\]/g, '\\$&');

/**
 * Places a popover ([popover] panel) below its opener (popovertarget): above if it doesn't fit below, right-aligned if it would overflow on the right.
 * Opening, closing, outside clicks and Esc are handled by the browser's Popover API
 */
const bindPopoverRaw = (pop: HTMLElement): (() => void) => {
  const doc = pop.ownerDocument;
  const view = doc.defaultView;
  const gap = 8;
  const margin = 8;
  const place = (measure: boolean) => {
    const invoker = pop.id ? doc.querySelector<HTMLElement>(`[popovertarget="${attrValue(pop.id)}"]`) : null;
    if (!invoker || !view) return;
    const r = invoker.getBoundingClientRect();
    const p = measure ? pop.getBoundingClientRect() : { width: 0, height: 0 };
    let top = r.bottom + gap;
    if (measure && top + p.height > view.innerHeight - margin && r.top - gap - p.height >= margin) top = r.top - gap - p.height;
    let left = r.left;
    if (measure && left + p.width > view.innerWidth - margin) left = Math.max(margin, r.right - p.width);
    pop.style.setProperty('--_x', `${Math.round(left)}px`);
    pop.style.setProperty('--_y', `${Math.round(top)}px`);
  };
  const isOpen = () => {
    try {
      return pop.matches(':popover-open');
    } catch {
      return false;
    }
  };
  // Place roughly before opening (avoids a flash), then measure and correct once open
  const onBefore = (e: Event) => {
    if ((e as Event & { newState?: string }).newState === 'open') place(false);
  };
  const onToggle = (e: Event) => {
    if ((e as Event & { newState?: string }).newState === 'open') place(true);
  };
  const onMove = () => {
    if (isOpen()) place(true);
  };
  pop.addEventListener('beforetoggle', onBefore);
  pop.addEventListener('toggle', onToggle);
  view?.addEventListener('resize', onMove);
  view?.addEventListener('scroll', onMove, { passive: true, capture: true });
  return () => {
    pop.removeEventListener('beforetoggle', onBefore);
    pop.removeEventListener('toggle', onToggle);
    view?.removeEventListener('resize', onMove);
    view?.removeEventListener('scroll', onMove, { capture: true });
  };
};

/**
 * Keyboard handling for a menu (role="menu"). Up, Down, Home and End move between items; choosing an item closes a popover menu.
 * A popover menu focuses its first item when it opens
 */
const bindMenuRaw = (menu: HTMLElement): (() => void) => {
  const items = () => [...menu.querySelectorAll<HTMLElement>('[role^="menuitem"]')].filter((i) => !(i as HTMLButtonElement).disabled);
  const unbindPopover = menu.hasAttribute('popover') ? bindPopover(menu) : () => {};
  const onKeyDown = (e: KeyboardEvent) => {
    const list = items();
    if (list.length === 0) return;
    const i = list.indexOf(e.target as HTMLElement);
    const next =
      e.key === 'ArrowDown'
        ? (i + 1) % list.length
        : e.key === 'ArrowUp'
          ? (i - 1 + list.length) % list.length
          : e.key === 'Home'
            ? 0
            : e.key === 'End'
              ? list.length - 1
              : null;
    if (next === null) return;
    e.preventDefault();
    list[next]!.focus();
  };
  const onClick = (e: MouseEvent) => {
    const item = (e.target as Element | null)?.closest('[role^="menuitem"]');
    if (item && menu.hasAttribute('popover') && 'hidePopover' in menu) menu.hidePopover();
  };
  const onToggle = (e: Event) => {
    if ((e as Event & { newState?: string }).newState === 'open') items()[0]?.focus();
  };
  menu.addEventListener('keydown', onKeyDown);
  menu.addEventListener('click', onClick);
  menu.addEventListener('toggle', onToggle);
  return () => {
    unbindPopover();
    menu.removeEventListener('keydown', onKeyDown);
    menu.removeEventListener('click', onClick);
    menu.removeEventListener('toggle', onToggle);
  };
};

/**
 * Toolbar: a single Tab stop, with arrow keys, Home and End moving inside (WAI-ARIA toolbar).
 * In text inputs, left and right are left for moving the caret
 */
const bindToolbarRaw = (root: HTMLElement): (() => void) => {
  const items = () =>
    [...root.querySelectorAll<HTMLElement>('button, a[href], input, select, textarea')].filter(
      (el) => !(el as HTMLButtonElement).disabled && !el.closest('[hidden]'),
    );
  const setCurrent = (current: HTMLElement) => {
    for (const el of items()) el.tabIndex = el === current ? 0 : -1;
  };
  const first = items();
  if (first.length > 0) setCurrent(first.find((el) => el.getAttribute('tabindex') === '0') ?? first[0]!);
  const onKeyDown = (e: KeyboardEvent) => {
    const all = items();
    const i = all.indexOf(e.target as HTMLElement);
    if (i < 0) return;
    const key = e.key;
    const typing =
      e.target instanceof HTMLTextAreaElement ||
      (e.target instanceof HTMLInputElement && !['button', 'checkbox', 'radio', 'range'].includes(e.target.type));
    if (typing && (key === 'ArrowLeft' || key === 'ArrowRight' || key === 'Home' || key === 'End')) return;
    const next = nextTabIndex(key, i, all.length);
    if (next === null) return;
    e.preventDefault();
    setCurrent(all[next]!);
    all[next]!.focus();
  };
  const onFocusIn = (e: FocusEvent) => {
    const el = e.target as HTMLElement;
    if (items().includes(el)) setCurrent(el);
  };
  root.addEventListener('keydown', onKeyDown);
  root.addEventListener('focusin', onFocusIn);
  return () => {
    root.removeEventListener('keydown', onKeyDown);
    root.removeEventListener('focusin', onFocusIn);
  };
};

/**
 * Tree: Up and Down move through visible items, Right opens or goes to the child, Left closes or goes to the parent. Enter, Space and click toggle items with children and choose the others.
 * Choosing fires nv-change (detail.value) on the element
 */
const bindTreeRaw = (root: HTMLElement): (() => void) => {
  const parentOf = (item: Element) => item.parentElement?.closest<HTMLElement>('[role="treeitem"]') ?? null;
  const activate = (item: HTMLElement) => {
    if (item.getAttribute('aria-disabled') === 'true') return;
    if (item.hasAttribute('aria-expanded')) {
      item.setAttribute('aria-expanded', String(item.getAttribute('aria-expanded') !== 'true'));
      return;
    }
    const value = item.dataset.value;
    if (value == null) return;
    setTreeValue(root, value);
    root.dispatchEvent(new CustomEvent('nv-change', { detail: { value }, bubbles: true }));
  };
  const onClick = (e: MouseEvent) => {
    const label = (e.target as Element | null)?.closest('.nv-tree__label');
    const item = label?.closest<HTMLElement>('[role="treeitem"]');
    if (!item || !root.contains(item)) return;
    focusTreeItem(root, item);
    activate(item);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const item = e.target as HTMLElement;
    if (item.getAttribute('role') !== 'treeitem' || !root.contains(item)) return;
    const list = visibleTreeItems(root);
    const i = list.indexOf(item);
    const expanded = item.getAttribute('aria-expanded');
    let target: HTMLElement | null | undefined;
    switch (e.key) {
      case 'ArrowDown':
        target = list[i + 1];
        break;
      case 'ArrowUp':
        target = list[i - 1];
        break;
      case 'Home':
        target = list[0];
        break;
      case 'End':
        target = list.at(-1);
        break;
      case 'ArrowRight':
        if (expanded === 'false') item.setAttribute('aria-expanded', 'true');
        else if (expanded === 'true') target = item.querySelector<HTMLElement>('[role="treeitem"]');
        break;
      case 'ArrowLeft':
        if (expanded === 'true') item.setAttribute('aria-expanded', 'false');
        else target = parentOf(item);
        break;
      case 'Enter':
      case ' ':
        activate(item);
        break;
      default:
        return;
    }
    e.preventDefault();
    if (target) focusTreeItem(root, target);
  };
  root.addEventListener('click', onClick);
  root.addEventListener('keydown', onKeyDown);
  return () => {
    root.removeEventListener('click', onClick);
    root.removeEventListener('keydown', onKeyDown);
  };
};

/**
 * Command palette (<dialog class="nv-command">). Shows only items containing the typed text; Up and Down move, Enter or click chooses.
 * Focus stays in the input and the active item is conveyed with aria-activedescendant. Choosing fires nv-change (detail.value) and closes.
 * With data-nv-hotkey="k", Ctrl/⌘ plus that key toggles it. Closing clears the input
 */
const bindCommandRaw = (root: HTMLElement): (() => void) => {
  const dialog = root as HTMLDialogElement;
  const doc = root.ownerDocument;
  const fold = (t: string) => t.normalize('NFKC').toLowerCase().trim();
  // Frameworks may redraw the contents, so look them up each time
  const input = () => root.querySelector<HTMLInputElement>('.nv-command__input');
  const options = () => [...root.querySelectorAll<HTMLElement>('[role="option"]')];
  const visible = () => options().filter((o) => !o.hidden && o.getAttribute('aria-disabled') !== 'true');
  const active = () => root.querySelector<HTMLElement>('[role="option"][data-active]');

  const setActive = (o: HTMLElement | null | undefined) => {
    for (const x of options()) {
      x.removeAttribute('data-active');
      x.setAttribute('aria-selected', 'false');
    }
    const field = input();
    if (!o) return field?.removeAttribute('aria-activedescendant');
    o.setAttribute('data-active', '');
    o.setAttribute('aria-selected', 'true');
    field?.setAttribute('aria-activedescendant', o.id);
    o.scrollIntoView?.({ block: 'nearest' });
  };
  const filter = () => {
    const q = fold(input()?.value ?? '');
    for (const o of options()) {
      const text = `${o.querySelector('.nv-command__label')?.textContent ?? ''} ${o.dataset.keywords ?? ''}`;
      o.hidden = q !== '' && !fold(text).includes(q);
    }
    for (const g of root.querySelectorAll<HTMLElement>('.nv-command__group'))
      g.hidden = ![...g.querySelectorAll<HTMLElement>('[role="option"]')].some((o) => !o.hidden);
    const empty = root.querySelector<HTMLElement>('.nv-command__empty');
    if (empty) empty.hidden = options().some((o) => !o.hidden);
    setActive(visible()[0]);
  };
  const choose = (o: HTMLElement) => {
    if (o.getAttribute('aria-disabled') === 'true') return;
    root.dispatchEvent(new CustomEvent('nv-change', { detail: { value: o.dataset.value }, bubbles: true }));
    if (dialog.open) dialog.close();
  };

  const onInput = (e: Event) => {
    if ((e.target as Element).classList?.contains('nv-command__input')) filter();
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (!(e.target as Element).classList?.contains('nv-command__input')) return;
    const list = visible();
    const i = list.indexOf(active()!);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (list.length === 0) return;
      const step = e.key === 'ArrowDown' ? 1 : -1;
      setActive(list[i < 0 ? 0 : (i + step + list.length) % list.length]);
    } else if (e.key === 'Enter') {
      const o = active();
      if (!o) return;
      e.preventDefault();
      choose(o);
    }
  };
  const optionOf = (e: Event) => (e.target as Element | null)?.closest?.<HTMLElement>('[role="option"]') ?? null;
  const onMouseMove = (e: MouseEvent) => {
    const o = optionOf(e);
    if (o && o !== active() && o.getAttribute('aria-disabled') !== 'true') setActive(o);
  };
  // Keep focus in the input when an item is pressed
  const onMouseDown = (e: MouseEvent) => {
    if (optionOf(e)) e.preventDefault();
  };
  const onClick = (e: MouseEvent) => {
    const o = optionOf(e);
    if (o) choose(o);
    else if (isBackdropClick(dialog, e)) dialog.close();
  };
  const onClose = () => {
    const field = input();
    if (field) field.value = '';
    filter();
  };
  const onHotkey = (e: KeyboardEvent) => {
    const key = root.dataset.nvHotkey;
    if (!key || !(e.metaKey || e.ctrlKey) || e.altKey || e.key.toLowerCase() !== key.toLowerCase()) return;
    e.preventDefault();
    if (dialog.open) dialog.close();
    else {
      dialog.showModal();
      input()?.focus();
    }
  };

  filter();
  root.addEventListener('input', onInput);
  root.addEventListener('keydown', onKeyDown);
  root.addEventListener('mousemove', onMouseMove);
  root.addEventListener('mousedown', onMouseDown);
  root.addEventListener('click', onClick);
  root.addEventListener('close', onClose);
  doc.addEventListener('keydown', onHotkey);
  return () => {
    root.removeEventListener('input', onInput);
    root.removeEventListener('keydown', onKeyDown);
    root.removeEventListener('mousemove', onMouseMove);
    root.removeEventListener('mousedown', onMouseDown);
    root.removeEventListener('click', onClick);
    root.removeEventListener('close', onClose);
    doc.removeEventListener('keydown', onHotkey);
  };
};

/**
 * Password visibility toggle. The button's name stays the same; aria-pressed conveys the state
 */
const bindPasswordRaw = (root: HTMLElement): (() => void) => {
  const onClick = (e: MouseEvent) => {
    const toggle = (e.target as Element | null)?.closest<HTMLButtonElement>('.nv-password__toggle');
    const input = root.querySelector('input');
    if (!toggle || !input || input.disabled) return;
    const shown = input.type === 'password';
    input.type = shown ? 'text' : 'password';
    toggle.setAttribute('aria-pressed', String(shown));
  };
  root.addEventListener('click', onClick);
  return () => root.removeEventListener('click', onClick);
};

/**
 * Number step buttons. Native stepUp/stepDown respect min, max and step, and fire the same input and change events as typing
 */
const bindNumberRaw = (root: HTMLElement): (() => void) => {
  const onClick = (e: MouseEvent) => {
    const button = (e.target as Element | null)?.closest('.nv-number__dec, .nv-number__inc');
    const input = root.querySelector('input');
    if (!button || !input || input.disabled || input.readOnly) return;
    const before = input.value;
    try {
      if (button.classList.contains('nv-number__inc')) input.stepUp();
      else input.stepDown();
    } catch {
      return;
    }
    if (input.value === before) return;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  };
  root.addEventListener('click', onClick);
  return () => root.removeEventListener('click', onClick);
};

/**
 * Combobox (type and pick a suggestion), following the WAI-ARIA APG “list autocomplete” pattern.
 * Shows only suggestions containing the typed text; Up and Down move, Enter chooses. Focus stays in the input and the active suggestion is conveyed with aria-activedescendant.
 * Choosing puts the suggestion's text in the input, fires the same input and change events as typing, and nv-change (detail.value) on the outer element
 */
const bindComboboxRaw = (root: HTMLElement): (() => void) => {
  const input = root.querySelector<HTMLInputElement>('[role="combobox"]');
  const list = root.querySelector<HTMLElement>('[role="listbox"]');
  if (!input || !list) return () => {};
  const fold = (t: string) => t.normalize('NFKC').toLowerCase().trim();
  const options = () => [...list.querySelectorAll<HTMLElement>('[role="option"]')];
  const visible = () => options().filter((o) => !o.hidden && o.getAttribute('aria-disabled') !== 'true');
  let active: HTMLElement | null = null;
  let selecting = false;

  const setActive = (o: HTMLElement | null) => {
    active?.removeAttribute('data-active');
    active = o;
    if (o) {
      o.setAttribute('data-active', '');
      input.setAttribute('aria-activedescendant', o.id);
      o.scrollIntoView?.({ block: 'nearest' });
    } else input.removeAttribute('aria-activedescendant');
  };
  const filter = () => {
    const q = fold(input.value);
    for (const o of options()) o.hidden = q !== '' && !fold(o.textContent ?? '').includes(q);
  };
  const open = () => {
    if (visible().length === 0) return close();
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  };
  const close = () => {
    list.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    setActive(null);
  };
  const select = (o: HTMLElement) => {
    if (o.getAttribute('aria-disabled') === 'true') return;
    for (const x of options()) x.setAttribute('aria-selected', String(x === o));
    selecting = true;
    input.value = o.textContent ?? '';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    selecting = false;
    close();
    root.dispatchEvent(new CustomEvent('nv-change', { bubbles: true, detail: { value: o.dataset.value ?? o.textContent ?? '' } }));
  };

  const onInput = () => {
    if (selecting) return;
    filter();
    setActive(null);
    open();
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const shown = !list.hidden;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!shown) {
        filter();
        open();
        if (e.altKey) return;
      }
      const v = visible();
      if (v.length === 0) return;
      const i = active ? v.indexOf(active) : -1;
      setActive(e.key === 'ArrowDown' ? v[(i + 1) % v.length]! : v[i <= 0 ? v.length - 1 : i - 1]!);
    } else if (e.key === 'Enter' && shown && active) {
      e.preventDefault();
      select(active);
    } else if (e.key === 'Escape' && shown) {
      e.preventDefault();
      close();
    }
  };
  // Keep focus in the input when a suggestion is pressed
  const onPointerDown = (e: Event) => e.preventDefault();
  const onClick = (e: MouseEvent) => {
    const o = (e.target as Element | null)?.closest<HTMLElement>('[role="option"]');
    if (o) select(o);
  };
  const onFocusOut = (e: FocusEvent) => {
    if (!root.contains(e.relatedTarget as Node | null)) close();
  };

  input.addEventListener('input', onInput);
  input.addEventListener('keydown', onKeyDown);
  list.addEventListener('mousedown', onPointerDown);
  list.addEventListener('click', onClick);
  root.addEventListener('focusout', onFocusOut);
  return () => {
    input.removeEventListener('input', onInput);
    input.removeEventListener('keydown', onKeyDown);
    list.removeEventListener('mousedown', onPointerDown);
    list.removeEventListener('click', onClick);
    root.removeEventListener('focusout', onFocusOut);
  };
};

/**
 * Calendar. Redraws its contents whenever the month changes or a day is chosen (state lives only in the outer element's data-nv-* and the tabindex of the day that takes Tab).
 * Arrows, Home, End, PageUp and PageDown move between days, turning the month when crossing it. Choosing fires nv-change (detail.value)
 */
const bindCalendarRaw = (root: HTMLElement): (() => void) => {
  const current = () =>
    root.querySelector<HTMLElement>('.nv-calendar__day[tabindex="0"]')?.dataset.date ?? calendarState(calendarOptionsFrom(root)).focus;
  const render = (focus: string) => {
    root.innerHTML = calendarHTML(calendarOptionsFrom(root), focus);
  };
  const dayButton = (iso: string) => root.querySelector<HTMLButtonElement>(`.nv-calendar__day[data-date="${iso}"]`);
  // Draw it when empty, so plain HTML can place it without writing the contents
  if (!root.querySelector('.nv-calendar__grid')) root.innerHTML = calendarHTML(calendarOptionsFrom(root));

  const onClick = (e: MouseEvent) => {
    const t = e.target as Element | null;
    const day = t?.closest<HTMLButtonElement>('.nv-calendar__day');
    if (day && !day.disabled && day.dataset.date) {
      const value = day.dataset.date;
      root.dataset.nvValue = value;
      render(value);
      dayButton(value)?.focus();
      root.dispatchEvent(new CustomEvent('nv-change', { bubbles: true, detail: { value } }));
      return;
    }
    const step = t?.closest('.nv-calendar__prev') ? -1 : t?.closest('.nv-calendar__next') ? 1 : 0;
    if (!step) return;
    render(addMonths(current(), step));
    root.querySelector<HTMLElement>(step < 0 ? '.nv-calendar__prev' : '.nv-calendar__next')?.focus();
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const day = (e.target as Element | null)?.closest<HTMLButtonElement>('.nv-calendar__day');
    if (!day?.dataset.date) return;
    const target = calendarKeyTarget(day.dataset.date, e.key, e.shiftKey);
    if (!target) return;
    e.preventDefault();
    const { min, max } = calendarOptionsFrom(root);
    if ((min && target < min) || (max && target > max)) return;
    let next = dayButton(target);
    if (next) {
      day.tabIndex = -1;
      next.tabIndex = 0;
    } else {
      render(target);
      next = dayButton(target);
    }
    next?.focus();
  };
  root.addEventListener('click', onClick);
  root.addEventListener('keydown', onKeyDown);
  return () => {
    root.removeEventListener('click', onClick);
    root.removeEventListener('keydown', onKeyDown);
  };
};

/**
 * Table of contents: puts aria-current="location" on the link of the last heading that passed the top of the viewport; at the end of the page, the last heading.
 * The top line follows the headings' scroll-margin-top (set by .nv-prose), so a heading jumped to from the TOC is selected right away
 */
const bindTocRaw = (root: HTMLElement): (() => void) => {
  const view = root.ownerDocument.defaultView;
  if (!view) return () => {};
  const doc = root.ownerDocument;
  const targetOf = (link: HTMLAnchorElement): HTMLElement | null => {
    const raw = (link.getAttribute('href') ?? '').slice(1);
    if (!raw) return null;
    try {
      return doc.getElementById(decodeURIComponent(raw)) ?? doc.getElementById(raw);
    } catch {
      return doc.getElementById(raw);
    }
  };
  // Scroll only inside the TOC (never the whole page). Does nothing when the TOC doesn't overflow
  const reveal = (link: HTMLElement) => {
    if (root.scrollHeight <= root.clientHeight) return;
    const box = root.getBoundingClientRect();
    const r = link.getBoundingClientRect();
    if (r.top < box.top || r.bottom > box.bottom) root.scrollTop += r.top - box.top - root.clientHeight / 2 + r.height;
  };
  const update = () => {
    const pairs = [...root.querySelectorAll<HTMLAnchorElement>('a.nv-toc__link')]
      .map((link) => ({ link, target: targetOf(link) }))
      .filter((p): p is { link: HTMLAnchorElement; target: HTMLElement } => p.target !== null);
    if (pairs.length === 0) return;
    const offset = (parseFloat(view.getComputedStyle(pairs[0]!.target).scrollMarginTop) || 96) + 1;
    const atBottom = view.innerHeight + view.scrollY >= doc.documentElement.scrollHeight - 2;
    let active = atBottom ? pairs[pairs.length - 1] : undefined;
    if (!atBottom) for (const p of pairs) if (p.target.getBoundingClientRect().top <= offset) active = p;
    for (const { link } of pairs) {
      const on = link === active?.link;
      if (on === (link.getAttribute('aria-current') === 'location')) continue;
      if (on) {
        link.setAttribute('aria-current', 'location');
        reveal(link);
      } else link.removeAttribute('aria-current');
    }
  };
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    view.requestAnimationFrame(() => {
      ticking = false;
      update();
    });
  };
  view.addEventListener('scroll', onScroll, { passive: true });
  view.addEventListener('resize', onScroll, { passive: true });
  update();
  return () => {
    view.removeEventListener('scroll', onScroll);
    view.removeEventListener('resize', onScroll);
  };
};

/**
 * Tag input: Enter or a comma adds what was typed, Backspace in an empty input removes the last tag, the × buttons remove and the suggestions add.
 * Every change fires nv-change (detail.value: string[]) on the element
 */
const bindTagInputRaw = (root: HTMLElement): (() => void) => {
  const input = () => root.querySelector<HTMLInputElement>('input:not([type="hidden"])');
  const commit = (next: string[]) => {
    const tags = nextTags(root, next);
    if (joinTags(tags) === root.getAttribute('data-nv-value')) return;
    setTagInputValue(root, tags);
    root.dispatchEvent(new CustomEvent('nv-change', { detail: { value: tags }, bubbles: true }));
  };
  const current = () => splitTags(root.getAttribute('data-nv-value'));
  const full = () => current().length >= Number(root.getAttribute('data-nv-max') || Infinity);
  const pending = () => root.dispatchEvent(new CustomEvent('nv-pending', { detail: { value: input()?.value ?? '' }, bubbles: true }));
  // At the limit the text stays, so nothing typed is lost without a word
  const add = (el: HTMLInputElement) => {
    if (full()) return;
    commit([...current(), el.value]);
    el.value = '';
    pending();
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const el = input();
    // Enter while an IME is composing (Japanese and so on) confirms the conversion; it must not add a tag
    if (e.target !== el || !el || e.isComposing || e.keyCode === 229) return;
    if (e.key === 'Enter' || e.key === ',') {
      if (!el.value.trim()) {
        if (e.key === ',') e.preventDefault();
        return;
      }
      e.preventDefault();
      add(el);
    } else if (e.key === 'Backspace' && el.value === '' && current().length > 0) {
      commit(current().slice(0, -1));
    }
  };
  const onClick = (e: MouseEvent) => {
    const btn = (e.target as Element | null)?.closest<HTMLButtonElement>('.nv-taginput__remove, .nv-taginput__add');
    if (!btn || !root.contains(btn)) return;
    const value = btn.getAttribute('data-value') ?? '';
    const now = current();
    commit(btn.matches('.nv-taginput__remove') ? now.filter((t) => t !== value) : [...now, value]);
    // The pressed button is gone after the redraw, so focus moves to the input
    input()?.focus();
  };
  const onInput = (e: Event) => {
    if (e.target === input()) pending();
  };
  // Moving to a suggestion or a remove button stays inside, so half-typed text is only added on really leaving
  const onFocusOut = (e: FocusEvent) => {
    const el = input();
    if (!root.hasAttribute('data-nv-blur') || !el?.value.trim()) return;
    if (e.relatedTarget instanceof Node && root.contains(e.relatedTarget)) return;
    add(el);
  };
  root.addEventListener('keydown', onKeyDown);
  root.addEventListener('click', onClick);
  root.addEventListener('input', onInput);
  root.addEventListener('focusout', onFocusOut);
  return () => {
    root.removeEventListener('keydown', onKeyDown);
    root.removeEventListener('click', onClick);
    root.removeEventListener('input', onInput);
    root.removeEventListener('focusout', onFocusOut);
  };
};

/**
 * Dialog (<dialog class="nv-dialog">). .nv-dialog__close closes it, and with data-nv-closable so does a click on the backdrop.
 * While aria-busy="true" nothing closes it, Esc included. Attributes are read each time, so they can change while it is open
 */
const bindDialogRaw = (root: HTMLElement): (() => void) => {
  const dialog = root as HTMLDialogElement;
  const busy = () => dialog.getAttribute('aria-busy') === 'true';
  // Selecting text and letting go outside also ends in a click on the backdrop, so the press has to start there too
  let pressed = false;
  const onPointerDown = (e: MouseEvent) => {
    pressed = isBackdropClick(dialog, e);
  };
  const onClick = (e: MouseEvent) => {
    if (busy()) return;
    const button = (e.target as Element | null)?.closest('.nv-dialog__close');
    if (button && button.closest('dialog') === dialog) dialog.close();
    else if (dialog.hasAttribute('data-nv-closable') && pressed && isBackdropClick(dialog, e)) dialog.close();
  };
  const onCancel = (e: Event) => {
    if (e.target === dialog && busy()) e.preventDefault();
  };
  // Chrome lets a second Esc through even when cancel is prevented, so the key itself is stopped too
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && busy()) e.preventDefault();
  };
  dialog.addEventListener('pointerdown', onPointerDown);
  dialog.addEventListener('click', onClick);
  dialog.addEventListener('cancel', onCancel);
  dialog.addEventListener('keydown', onKeyDown);
  return () => {
    dialog.removeEventListener('pointerdown', onPointerDown);
    dialog.removeEventListener('click', onClick);
    dialog.removeEventListener('cancel', onCancel);
    dialog.removeEventListener('keydown', onKeyDown);
  };
};

/** Avatar with a picture (<span class="nv-avatar" data-nv-fallback="K"><img></span>). When the picture can't be read, the letters take its place */
const bindAvatarRaw = (root: HTMLElement): (() => void) => {
  const img = root.querySelector('img');
  if (!img) return () => {};
  const fail = () => {
    const name = img.alt;
    img.remove();
    root.textContent = root.getAttribute('data-nv-fallback') ?? '';
    if (name) {
      root.setAttribute('role', 'img');
      root.setAttribute('aria-label', name);
    }
  };
  // It may have failed before the script ran
  if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) fail();
  else img.addEventListener('error', fail, { once: true });
  return () => img.removeEventListener('error', fail);
};

/**
 * Never bind the same element twice: with React or other islands on an Astro page, both the page-wide enhance and the island component try to
 */
const once = <T extends Element>(bind: (el: T) => () => void): ((el: T) => () => void) => {
  const bound = new WeakSet<Element>();
  return (el) => {
    if (bound.has(el)) return () => {};
    bound.add(el);
    const off = bind(el);
    return () => {
      bound.delete(el);
      off();
    };
  };
};

export const bindDropdown = once(bindDropdownRaw);
export const bindTooltip = once(bindTooltipRaw);
export const bindCarousel = once(bindCarouselRaw);
export const bindPopover = once(bindPopoverRaw);
export const bindMenu = once(bindMenuRaw);
export const bindPassword = once(bindPasswordRaw);
export const bindNumber = once(bindNumberRaw);
export const bindCombobox = once(bindComboboxRaw);
export const bindCalendar = once(bindCalendarRaw);
export const bindToolbar = once(bindToolbarRaw);
export const bindTree = once(bindTreeRaw);
export const bindCommand = once(bindCommandRaw);
export const bindToc = once(bindTocRaw);
export const bindTagInput = once(bindTagInputRaw);
export const bindDialog = once(bindDialogRaw);
export const bindAvatar = once(bindAvatarRaw);
