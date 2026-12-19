/**
 * ブラウザでの動き。各フレームワークの部品が mount 時に呼び、戻り値の関数で外す
 */
import { nextTabIndex } from './logic.ts';
import { focusTreeItem, setTreeValue, visibleTreeItems } from './tree.ts';
import { addMonths, calendarHTML, calendarKeyTarget, calendarOptionsFrom, calendarState } from './calendar.ts';

/**
 * ナビのドロップダウン（<details class="nv-dropdown">）。
 * 外を押す・Esc・フォーカスが外に出たら閉じ、ひとつ開いたら同じナビの他は閉じる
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

/** ドロワーの背景（<dialog> そのもの）を押したら閉じる。中の面を押したときは閉じない */
export const isBackdropClick = (dialog: HTMLDialogElement, e: MouseEvent): boolean => {
  if (e.target !== dialog) return false;
  const r = dialog.getBoundingClientRect();
  return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
};

/** スライダー（<input type="range" class="nv-slider">）の塗りを値に合わせる */
export const syncSlider = (input: HTMLInputElement): void => {
  const min = Number(input.min || 0);
  const max = Number(input.max || 100);
  const pct = max === min ? 0 : Math.min(100, Math.max(0, ((Number(input.value) - min) / (max - min)) * 100));
  input.style.setProperty('--_pct', `${pct}%`);
};

/**
 * ツールチップ（<span class="nv-tooltip">）。表示中に Esc で隠し、ポインターやフォーカスが離れたら元に戻す（WCAG 1.4.13）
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
 * カルーセル（<section class="nv-carousel">）。前へ・次へのボタンで 1 画面ぶん送り、端ではボタンを押せなくする。
 * 送りは横スクロール（scroll-snap）なので、指やトラックパッド・キーボード（中にフォーカスして左右キー）でも動く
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
 * ポップオーバー（[popover] の面）を、開くボタン（popovertarget）の下に置く。下に入らなければ上に、右にはみ出すなら右端をそろえる。
 * 開閉・外を押す・Esc はブラウザの Popover API が行う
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
  // 開く前に大まかに置き（ちらつきを防ぐ）、開いたあとに大きさを測って直す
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
 * メニュー（role="menu"）のキー操作。上下・Home・End で項目を移り、項目を選んだらポップオーバーなら閉じる。
 * ポップオーバーのメニューは、開いたら最初の項目にフォーカスする
 */
const bindMenuRaw = (menu: HTMLElement): (() => void) => {
  const items = () => [...menu.querySelectorAll<HTMLElement>('[role="menuitem"]')].filter((i) => !(i as HTMLButtonElement).disabled);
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
    const item = (e.target as Element | null)?.closest('[role="menuitem"]');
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
 * ツールバー: Tab で入るのは 1 つだけにし、中は矢印キー・Home・End で移る（WAI-ARIA の toolbar）。
 * 文字の入力欄では左右キーをカーソル移動に残す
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
 * ツリー: 上下で見えている項目を移り、右で開く・子へ、左で閉じる・親へ。Enter・Space・クリックで、子を持つ項目は開け閉め、ほかは選ぶ。
 * 選ぶと要素に nv-change（detail.value）を出す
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
 * コマンドパレット（<dialog class="nv-command">）。打った文字を含む項目だけを出し、上下で移り Enter・クリックで選ぶ。
 * フォーカスは入力欄に残し、今の項目は aria-activedescendant で伝える。選ぶと nv-change（detail.value）を出して閉じる。
 * data-nv-hotkey="k" があれば Ctrl・⌘ と一緒に押すと開け閉めする。閉じると入力を空に戻す
 */
const bindCommandRaw = (root: HTMLElement): (() => void) => {
  const dialog = root as HTMLDialogElement;
  const doc = root.ownerDocument;
  const fold = (t: string) => t.normalize('NFKC').toLowerCase().trim();
  // 中身はフレームワークが描き直すことがあるので、そのつど探す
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
  // 項目を押しても入力欄からフォーカスを外さない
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
 * パスワードの表示切り替え。ボタンの名前は変えず、aria-pressed で今の状態を伝える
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
 * 数値の増減ボタン。ネイティブの stepUp/stepDown で min・max・step を守り、手で打ったときと同じ input・change を出す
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
 * コンボボックス（入力して候補から選ぶ）。WAI-ARIA APG の「リストの自動補完」の形。
 * 打った文字を含む候補だけを出し、上下キーで移り Enter で選ぶ。フォーカスは入力欄に残し、今の候補は aria-activedescendant で伝える。
 * 選ぶと入力欄に候補の文字を入れ、手で打ったときと同じ input・change と、外側の要素に nv-change（detail.value）を出す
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
  // 候補を押してもフォーカスを入力欄から外さない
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
 * カレンダー。月を送る・日を選ぶたびに中身を描き直す（状態は外側の要素の data-nv-* と、Tab で入る日の tabindex にだけ持つ）。
 * 矢印・Home・End・PageUp・PageDown で日を移り、月をまたぐと月も送る。選ぶと nv-change（detail.value）を出す
 */
const bindCalendarRaw = (root: HTMLElement): (() => void) => {
  const current = () =>
    root.querySelector<HTMLElement>('.nv-calendar__day[tabindex="0"]')?.dataset.date ?? calendarState(calendarOptionsFrom(root)).focus;
  const render = (focus: string) => {
    root.innerHTML = calendarHTML(calendarOptionsFrom(root), focus);
  };
  const dayButton = (iso: string) => root.querySelector<HTMLButtonElement>(`.nv-calendar__day[data-date="${iso}"]`);
  // 素の HTML では中身を書かずに置けるよう、空なら描く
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
 * 目次: 画面の上端を越えた最後の見出しのリンクに aria-current="location" を付ける。ページの末尾では最後の見出し。
 * 上端の位置は見出しの scroll-margin-top（.nv-prose が持つ）に合わせ、目次から飛んだ直後にその見出しが選ばれるようにする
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
  // 目次の中だけを動かす（ページ全体は動かさない）。目次がはみ出していないときは何もしない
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
 * 同じ要素に 2 回付けない。Astro のページに React などの島があると、ページ全体の enhance と島の部品の両方が付けようとするため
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
