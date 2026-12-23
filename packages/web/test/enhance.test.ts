import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { cases } from '../../../test/parity/cases.ts';
import { setTagNormalizer } from '@novalumo/ui-core';
import { enhance } from '../src/index.ts';

let stop: (() => void) | undefined;
const mount = (html: string) => {
  document.body.innerHTML = html;
  stop = enhance();
};
const flush = () => new Promise((r) => setTimeout(r, 0));

beforeAll(() => {
  // jsdom has no showModal or close
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute('open');
    this.dispatchEvent(new Event('close'));
  };
});

afterEach(() => {
  stop?.();
  document.body.innerHTML = '';
});

describe('enhance', () => {
  it('ドキュメントの HTML のままのスイッチを切り替え、nv-change を出す', () => {
    mount(cases.switch);
    const sw = document.querySelector<HTMLButtonElement>('.nv-switch')!;
    const onChange = vi.fn<(e: Event) => void>();
    document.addEventListener('nv-change', onChange);
    sw.click();
    expect(sw.getAttribute('aria-checked')).toBe('false');
    expect((onChange.mock.calls[0]![0] as CustomEvent).detail).toEqual({ checked: false });
    document.removeEventListener('nv-change', onChange);
  });

  it('押せないスイッチは切り替えない', () => {
    mount(cases.switch.replace('<button', '<button disabled'));
    const sw = document.querySelector<HTMLButtonElement>('.nv-switch')!;
    sw.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect(sw.getAttribute('aria-checked')).toBe('true');
  });

  it('タブをクリックと左右キーで選び、パネルの hidden を切り替える', () => {
    mount(
      `<div role="tablist" aria-label="期間" class="nv-tabs"><button type="button" role="tab" class="nv-tab" aria-selected="true" tabindex="0" aria-controls="p1" data-value="m">月</button><button type="button" role="tab" class="nv-tab" aria-selected="false" tabindex="-1" aria-controls="p2" data-value="y">年</button></div><div id="p1"></div><div id="p2" hidden></div>`,
    );
    const [m, y] = document.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    y!.click();
    expect(y!.getAttribute('aria-selected')).toBe('true');
    expect(m!.tabIndex).toBe(-1);
    expect(document.getElementById('p1')!.hidden).toBe(true);
    expect(document.getElementById('p2')!.hidden).toBe(false);
    y!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    expect(m!.getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(m);
  });

  it('data-nv-dialog-open で開き、data-nv-dialog-close で閉じる', () => {
    mount(
      `<button type="button" data-nv-dialog-open="d" aria-expanded="false">開く</button><dialog id="d" class="nv-dialog"><button type="button" data-nv-dialog-close>閉じる</button></dialog>`,
    );
    const opener = document.querySelector<HTMLButtonElement>('[data-nv-dialog-open]')!;
    const dialog = document.querySelector('dialog')!;
    opener.click();
    expect(dialog.open).toBe(true);
    expect(opener.getAttribute('aria-expanded')).toBe('true');
    document.querySelector<HTMLButtonElement>('[data-nv-dialog-close]')!.click();
    expect(dialog.open).toBe(false);
    expect(opener.getAttribute('aria-expanded')).toBe('false');
  });

  it('スライダーの塗りを値に合わせる', () => {
    mount(cases.slider);
    const input = document.querySelector<HTMLInputElement>('.nv-slider')!;
    input.value = '75';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    expect(input.style.getPropertyValue('--_pct')).toBe('75%');
  });

  it('ドロップダウンは外を押すと閉じる。あとから足したものにも付く', async () => {
    mount('<main></main>');
    document.querySelector('main')!.innerHTML = cases.navbarDropdown;
    await flush();
    const details = document.querySelector('details')!;
    details.open = true;
    document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    expect(details.open).toBe(false);
  });

  it('外した要素の動きは外し、2 回呼んでも 1 回ぶんしか付けない', async () => {
    mount(cases.switch);
    expect(enhance()).toBe(stop);
    const sw = document.querySelector<HTMLButtonElement>('.nv-switch')!;
    sw.click();
    expect(sw.getAttribute('aria-checked')).toBe('false');
    stop!();
    sw.click();
    expect(sw.getAttribute('aria-checked')).toBe('false');
    stop = undefined;
  });

  it('選ぶ要素を変えると、その印のある要素だけを動かす', () => {
    document.body.innerHTML = `${cases.switch}<button type="button" role="switch" aria-checked="false" class="nv-switch" data-nv-switch aria-label="b"></button>`;
    stop = enhance(document, { switch: '[data-nv-switch]' });
    const [a, b] = document.querySelectorAll<HTMLButtonElement>('.nv-switch');
    a!.click();
    b!.click();
    expect(a!.getAttribute('aria-checked')).toBe('true');
    expect(b!.getAttribute('aria-checked')).toBe('true');
  });
});

describe('ポップオーバーとメニュー', () => {
  // jsdom has no Popover API
  const stubPopover = () => {
    const proto = HTMLElement.prototype as HTMLElement & { _open?: boolean };
    proto.showPopover = function (this: HTMLElement) {
      this.dataset.testOpen = '';
      const e = new Event('toggle') as Event & { newState: string };
      e.newState = 'open';
      this.dispatchEvent(e);
    };
    proto.hidePopover = function (this: HTMLElement) {
      delete this.dataset.testOpen;
    };
  };

  it('メニューは上下・Home・End で項目を移り、押せない項目は飛ばす', () => {
    mount(
      `<div role="menu" aria-label="操作" class="nv-menu"><button type="button" role="menuitem" class="nv-menu__item">編集</button><button type="button" role="menuitem" class="nv-menu__item" disabled>複製</button><button type="button" role="menuitem" class="nv-menu__item">削除</button></div>`,
    );
    const [edit, , del] = document.querySelectorAll<HTMLButtonElement>('[role="menuitem"]');
    edit!.focus();
    edit!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    expect(document.activeElement).toBe(del);
    del!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    expect(document.activeElement).toBe(edit);
    edit!.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    expect(document.activeElement).toBe(del);
  });

  it('ポップオーバーのメニューは開くと最初の項目にフォーカスし、項目を選ぶと閉じる', () => {
    stubPopover();
    mount(cases.menuPopover);
    const menu = document.querySelector<HTMLElement>('.nv-menu')!;
    const item = document.querySelector<HTMLButtonElement>('[role="menuitem"]')!;
    // jsdom doesn't move focus into a closed [popover], so check that it was called
    const focus = vi.spyOn(item, 'focus');
    menu.showPopover();
    expect(focus).toHaveBeenCalled();
    item.click();
    expect(menu.dataset.testOpen).toBeUndefined();
  });

  it('ポップオーバーは開くボタンの下に置く', () => {
    stubPopover();
    mount(`<button type="button" popovertarget="help">?</button>${cases.popover}`);
    const button = document.querySelector('button')!;
    button.getBoundingClientRect = () => ({
      top: 10,
      bottom: 42,
      left: 20,
      right: 52,
      width: 32,
      height: 32,
      x: 20,
      y: 10,
      toJSON: () => ({}),
    });
    const pop = document.querySelector<HTMLElement>('.nv-popover')!;
    pop.showPopover();
    expect(pop.style.getPropertyValue('--_y')).toBe('50px');
    expect(pop.style.getPropertyValue('--_x')).toBe('20px');
  });
});

describe('入力欄', () => {
  it('パスワードの表示を切り替え、aria-pressed で状態を伝える', () => {
    mount(cases.password);
    const input = document.querySelector('input')!;
    const toggle = document.querySelector<HTMLButtonElement>('.nv-password__toggle')!;
    toggle.click();
    expect(input.type).toBe('text');
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
    expect(toggle.getAttribute('aria-label')).toBe('Show password');
    toggle.click();
    expect(input.type).toBe('password');
    expect(toggle.getAttribute('aria-pressed')).toBe('false');
  });

  it('数値の増減ボタンは min・max を守り、input と change を出す', () => {
    mount(cases.number);
    const input = document.querySelector('input')!;
    input.value = '8';
    const changes: string[] = [];
    input.addEventListener('change', () => changes.push(input.value));
    const inc = document.querySelector<HTMLButtonElement>('.nv-number__inc')!;
    inc.click();
    inc.click();
    expect(input.value).toBe('9');
    expect(changes).toEqual(['9']);
    document.querySelector<HTMLButtonElement>('.nv-number__dec')!.click();
    expect(input.value).toBe('8');
  });
});

describe('コンボボックス', () => {
  const html = `<div class="nv-combobox"><input class="nv-input" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="c-list" autocomplete="off"><div id="c-list" role="listbox" class="nv-combobox__list" aria-label="候補" hidden><div id="c-0" role="option" class="nv-combobox__option" data-value="tokyo" aria-selected="false">東京</div><div id="c-1" role="option" class="nv-combobox__option" data-value="kyoto" aria-selected="false" aria-disabled="true">京都</div><div id="c-2" role="option" class="nv-combobox__option" data-value="higashi" aria-selected="false">東大阪</div></div></div>`;
  const key = (el: Element, k: string) => el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));

  it('打った文字を含む候補だけを出し、上下キーと Enter で選ぶ（押せない候補は飛ばす）', () => {
    mount(html);
    const input = document.querySelector('input')!;
    const list = document.querySelector<HTMLElement>('[role="listbox"]')!;
    const picked: string[] = [];
    document.querySelector('.nv-combobox')!.addEventListener('nv-change', (e) => picked.push((e as CustomEvent).detail.value));
    input.value = '東';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    expect(list.hidden).toBe(false);
    expect(input.getAttribute('aria-expanded')).toBe('true');
    expect(document.getElementById('c-1')!.hidden).toBe(true);
    key(input, 'ArrowDown');
    key(input, 'ArrowDown');
    expect(input.getAttribute('aria-activedescendant')).toBe('c-2');
    key(input, 'Enter');
    expect(input.value).toBe('東大阪');
    expect(picked).toEqual(['higashi']);
    expect(document.getElementById('c-2')!.getAttribute('aria-selected')).toBe('true');
    expect(list.hidden).toBe(true);
    expect(input.hasAttribute('aria-activedescendant')).toBe(false);
  });

  it('Esc で閉じ、当てはまる候補がなければ開かない。候補を押しても選べる', () => {
    mount(html);
    const input = document.querySelector('input')!;
    const list = document.querySelector<HTMLElement>('[role="listbox"]')!;
    key(input, 'ArrowDown');
    expect(list.hidden).toBe(false);
    key(input, 'Escape');
    expect(list.hidden).toBe(true);
    input.value = '札幌';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    expect(list.hidden).toBe(true);
    input.value = '';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    document.getElementById('c-0')!.click();
    expect(input.value).toBe('東京');
  });
});

describe('ツールバー', () => {
  const key = (el: Element, k: string) => el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));

  it('Tab で入るのは 1 つだけで、左右・Home・End で移る', () => {
    mount(cases.toolbar);
    const [bold, link] = document.querySelectorAll<HTMLButtonElement>('.nv-toolbar button');
    expect([bold!.tabIndex, link!.tabIndex]).toEqual([0, -1]);
    bold!.focus();
    key(bold!, 'ArrowRight');
    expect(document.activeElement).toBe(link);
    expect([bold!.tabIndex, link!.tabIndex]).toEqual([-1, 0]);
    key(link!, 'ArrowRight');
    expect(document.activeElement).toBe(bold);
    key(bold!, 'End');
    expect(document.activeElement).toBe(link);
    key(link!, 'Home');
    expect(document.activeElement).toBe(bold);
  });

  it('押して移ったボタンが次に Tab で入る場所になる。押せないボタンは飛ばす', () => {
    mount(
      cases.toolbar.replace(
        '>リンク<',
        '>リンク</button><button type="button" class="nv-button" disabled>消す</button><button type="button" class="nv-button">戻す<',
      ),
    );
    const [bold, link, , undo] = document.querySelectorAll<HTMLButtonElement>('.nv-toolbar button');
    link!.focus();
    expect(link!.tabIndex).toBe(0);
    key(link!, 'ArrowRight');
    expect(document.activeElement).toBe(undo);
    expect(bold!.tabIndex).toBe(-1);
  });
});

describe('ツリー', () => {
  const key = (el: Element, k: string) => el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));
  const item = (label: string) =>
    [...document.querySelectorAll<HTMLElement>('[role="treeitem"]')].find(
      (el) => el.querySelector('.nv-tree__label')!.textContent === label,
    )!;

  it('上下で見えている項目を移り、右で開いて子へ、左で親へ戻って閉じる', () => {
    mount(cases.tree);
    const start = document.querySelector<HTMLElement>('[role="treeitem"][tabindex="0"]')!;
    expect(start).toBe(item('tree.ts'));
    start.focus();
    key(start, 'ArrowDown');
    expect(document.activeElement).toBe(item('docs'));
    // Skip README.md inside closed docs
    key(item('docs'), 'ArrowDown');
    expect(document.activeElement).toBe(item('LICENSE'));
    key(item('LICENSE'), 'ArrowUp');
    key(item('docs'), 'ArrowRight');
    expect(item('docs').getAttribute('aria-expanded')).toBe('true');
    key(item('docs'), 'ArrowRight');
    expect(document.activeElement).toBe(item('README.md'));
    key(item('README.md'), 'ArrowLeft');
    expect(document.activeElement).toBe(item('docs'));
    key(item('docs'), 'ArrowLeft');
    expect(item('docs').getAttribute('aria-expanded')).toBe('false');
    expect(document.querySelectorAll('[role="treeitem"][tabindex="0"]')).toHaveLength(1);
  });

  it('葉を押す・Enter で選び nv-change を出す。子を持つ項目は開け閉めだけ。使えない項目は選ばない', () => {
    mount(cases.tree);
    const root = document.querySelector<HTMLElement>('.nv-tree')!;
    const picked: string[] = [];
    root.addEventListener('nv-change', (e) => picked.push((e as CustomEvent).detail.value));
    item('index.ts').querySelector<HTMLElement>('.nv-tree__label')!.click();
    expect(picked).toEqual(['src/index.ts']);
    expect(item('index.ts').getAttribute('aria-selected')).toBe('true');
    expect(item('tree.ts').getAttribute('aria-selected')).toBe('false');
    item('src').querySelector<HTMLElement>(':scope > .nv-tree__label')!.click();
    expect(item('src').getAttribute('aria-expanded')).toBe('false');
    key(item('LICENSE'), 'Enter');
    expect(picked).toEqual(['src/index.ts']);
    expect(root.dataset.nvValue).toBe('src/index.ts');
  });
});

describe('コマンドパレット', () => {
  const key = (el: Element, k: string, init: KeyboardEventInit = {}) =>
    el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, ...init }));
  const type = (input: HTMLInputElement, text: string) => {
    input.value = text;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  };
  const labels = () => [...document.querySelectorAll<HTMLElement>('.nv-command__item')].filter((o) => !o.hidden).map((o) => o.textContent);

  it('打った文字で絞り込み、当てはまらない見出しを隠す。keywords にも当てる', () => {
    mount(cases.commandPalette);
    const input = document.querySelector<HTMLInputElement>('.nv-command__input')!;
    expect(document.querySelector('[data-active]')!.textContent).toBe('記事を書くN');
    type(input, 'ｔｏｐ');
    expect(labels()).toEqual(['ホーム']);
    expect(document.querySelectorAll<HTMLElement>('.nv-command__group')[1]!.hidden).toBe(true);
    expect(input.getAttribute('aria-activedescendant')).toBe('cmd-opt-1');
    type(input, 'zzz');
    expect(labels()).toEqual([]);
    expect(document.querySelector<HTMLElement>('.nv-command__empty')!.hidden).toBe(false);
  });

  it('上下で移り（使えない項目は飛ばす）、Enter で nv-change を出して閉じる。閉じると入力を空に戻す', () => {
    mount(cases.commandPalette);
    const dialog = document.querySelector<HTMLDialogElement>('dialog')!;
    const picked: string[] = [];
    dialog.addEventListener('nv-change', (e) => picked.push((e as CustomEvent).detail.value));
    dialog.showModal();
    const input = document.querySelector<HTMLInputElement>('.nv-command__input')!;
    type(input, 'する');
    expect(labels()).toEqual(['削除する']);
    key(input, 'ArrowDown');
    key(input, 'Enter');
    expect(document.querySelector('[data-active]')).toBeNull();
    expect(picked).toEqual([]);
    type(input, '');
    key(input, 'ArrowDown');
    key(input, 'ArrowDown');
    key(input, 'ArrowDown');
    expect(document.querySelector('[data-active]')!.getAttribute('data-value')).toBe('new');
    key(input, 'ArrowUp');
    expect(document.querySelector('[data-active]')!.getAttribute('data-value')).toBe('settings');
    key(input, 'Enter');
    expect(picked).toEqual(['settings']);
    expect(dialog.open).toBe(false);
    expect(input.value).toBe('');
  });

  it('Ctrl・⌘ と hotkey で開け閉めする', () => {
    mount(cases.commandPalette);
    const dialog = document.querySelector<HTMLDialogElement>('dialog')!;
    key(document.body, 'k', { ctrlKey: true });
    expect(dialog.open).toBe(true);
    key(document.body, 'K', { metaKey: true });
    expect(dialog.open).toBe(false);
    key(document.body, 'k');
    expect(dialog.open).toBe(false);
  });
});

describe('カレンダー', () => {
  const key = (el: Element, k: string) => el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));
  const title = () => document.querySelector('.nv-calendar__title')!.textContent;

  it('日を押すと選び、nv-change を出す。選べない日は押せない', () => {
    mount(cases.calendar);
    const root = document.querySelector<HTMLElement>('.nv-calendar')!;
    const picked: string[] = [];
    root.addEventListener('nv-change', (e) => picked.push((e as CustomEvent).detail.value));
    expect(document.querySelector<HTMLButtonElement>('[data-date="2026-12-02"]')!.disabled).toBe(true);
    document.querySelector<HTMLButtonElement>('[data-date="2026-12-24"]')!.click();
    expect(picked).toEqual(['2026-12-24']);
    expect(root.dataset.nvValue).toBe('2026-12-24');
    expect(document.querySelector('[data-date="2026-12-24"]')!.getAttribute('aria-pressed')).toBe('true');
    expect(document.querySelector('[data-date="2026-12-19"]')!.getAttribute('aria-pressed')).toBe('false');
  });

  it('矢印で日を移り、月をまたぐと月も送る。前後のボタンで月を送る', () => {
    mount(cases.calendar);
    const start = document.querySelector<HTMLButtonElement>('.nv-calendar__day[tabindex="0"]')!;
    expect(start.dataset.date).toBe('2026-12-19');
    key(start, 'ArrowDown');
    expect(document.activeElement?.getAttribute('data-date')).toBe('2026-12-26');
    key(document.activeElement!, 'ArrowDown');
    expect(title()).toBe('January 2027');
    expect(document.activeElement?.getAttribute('data-date')).toBe('2027-01-02');
    // Doesn't move before the first day that can be chosen (12/3)
    key(document.activeElement!, 'PageUp');
    expect(title()).toBe('January 2027');
    key(document.activeElement!, 'ArrowUp');
    expect(title()).toBe('December 2026');
    expect(document.activeElement?.getAttribute('data-date')).toBe('2026-12-26');
    document.querySelector<HTMLButtonElement>('.nv-calendar__next')!.click();
    expect(title()).toBe('January 2027');
    expect(document.activeElement?.className).toBe('nv-calendar__next');
  });
});

it('カレンダーの中身が空なら描く', () => {
  mount('<div id="c" class="nv-calendar" role="group" aria-label="日付" data-nv-value="2027-02-14" data-nv-today="2027-02-01"></div>');
  expect(document.querySelector('.nv-calendar__title')!.textContent).toBe('February 2027');
  expect(document.querySelector('[data-date="2027-02-14"]')!.getAttribute('aria-pressed')).toBe('true');
});

it('カレンダーは近くの lang の言語で描く', () => {
  mount('<div lang="ja"><div id="c" class="nv-calendar" role="group" aria-label="日付" data-nv-today="2027-02-01"></div></div>');
  expect(document.querySelector('.nv-calendar__title')!.textContent).toBe('2027年2月');
  expect(document.querySelector('.nv-calendar__prev')!.getAttribute('aria-label')).toBe('前の月');
});

describe('目次', () => {
  const page = (scrolled: string) =>
    `${cases.toc}<h2 id="intro">はじめに</h2><h2 id="setup">入れ方</h2><h3 id="setup-astro">Astro の場合</h3>${scrolled}`;
  const current = () => [...document.querySelectorAll('a.nv-toc__link[aria-current="location"]')].map((a) => a.textContent);

  it('上端を越えた最後の見出しを aria-current で示す', () => {
    const tops: Record<string, number> = { intro: -400, setup: 40, 'setup-astro': 600 };
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
      return { top: tops[this.id] ?? 0, bottom: 0, height: 0 } as DOMRect;
    });
    Object.defineProperty(document.documentElement, 'scrollHeight', { configurable: true, value: 5000 });
    mount(page(''));
    expect(current()).toEqual(['入れ方']);
    vi.restoreAllMocks();
  });

  it('ページの末尾では最後の見出し', () => {
    Object.defineProperty(document.documentElement, 'scrollHeight', { configurable: true, value: 0 });
    mount(page(''));
    expect(current()).toEqual(['Astro の場合']);
  });
  it('Tag input adds on Enter, ignores Enter while composing, removes with Backspace and ×, and adds suggestions', () => {
    mount(cases.tagInput);
    const root = document.querySelector<HTMLElement>('.nv-taginput')!;
    const input = root.querySelector<HTMLInputElement>('#tags')!;
    const tags = () => [...root.querySelectorAll('.nv-taginput__tag')].map((li) => li.firstChild!.textContent);
    const changes: string[][] = [];
    root.addEventListener('nv-change', (e) => changes.push((e as CustomEvent<{ value: string[] }>).detail.value));
    const key = (k: string, init: KeyboardEventInit = {}) =>
      input.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...init }));

    input.value = 'あとで';
    key('Enter', { isComposing: true });
    expect(tags()).toEqual(['design']);
    key('Enter');
    expect(tags()).toEqual(['design', 'あとで']);
    expect(input.value).toBe('');
    expect([...root.querySelectorAll<HTMLInputElement>('input[type="hidden"]')].map((i) => i.value)).toEqual(['design', 'あとで']);

    input.value = 'design';
    key(',');
    expect(tags()).toEqual(['design', 'あとで']);

    key('Backspace');
    expect(tags()).toEqual(['design']);

    root.querySelector<HTMLButtonElement>('.nv-taginput__add[data-value="react"]')!.click();
    expect(tags()).toEqual(['design', 'react']);
    expect(root.querySelector('.nv-taginput__add[data-value="react"]')).toBeNull();
    expect(document.activeElement).toBe(input);

    root.querySelector<HTMLButtonElement>('.nv-taginput__remove[data-value="react"]')!.click();
    expect(tags()).toEqual(['design']);
    expect(root.querySelector('.nv-taginput__add[data-value="react"]')).not.toBeNull();
    expect(changes).toEqual([['design', 'あとで'], ['design'], ['design', 'react'], ['design']]);
  });

  it('A choice menu moves between menuitemradio items with the arrow keys', () => {
    mount(cases.menuChoice);
    const items = [...document.querySelectorAll<HTMLButtonElement>('.nv-menu__item')];
    items[0]!.focus();
    items[0]!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    expect(document.activeElement).toBe(items[1]);
    items[1]!.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    expect(document.activeElement).toBe(items[2]);
  });
});

describe('Dialog', () => {
  const html = cases.dialogClosable.replace('<dialog', '<dialog data-nv-closable=""');
  const open = () => {
    const dialog = document.querySelector<HTMLDialogElement>('dialog')!;
    vi.spyOn(dialog, 'getBoundingClientRect').mockReturnValue({ left: 100, right: 300, top: 100, bottom: 300 } as DOMRect);
    dialog.showModal();
    return dialog;
  };
  const at = (el: Element, type: string, x: number) => el.dispatchEvent(new MouseEvent(type, { bubbles: true, clientX: x, clientY: 200 }));

  it('closes with its close button and with a press on the backdrop', () => {
    mount(html);
    const dialog = open();
    dialog.querySelector<HTMLButtonElement>('.nv-dialog__close')!.click();
    expect(dialog.open).toBe(false);
    dialog.showModal();
    at(dialog, 'pointerdown', 20);
    at(dialog, 'click', 20);
    expect(dialog.open).toBe(false);
  });

  it('stays open when a drag that began inside ends on the backdrop', () => {
    mount(html);
    const dialog = open();
    at(dialog, 'pointerdown', 200);
    at(dialog, 'click', 20);
    expect(dialog.open).toBe(true);
  });

  it('stays open on the backdrop without data-nv-closable', () => {
    mount(cases.dialogClosable);
    const dialog = open();
    at(dialog, 'pointerdown', 20);
    at(dialog, 'click', 20);
    expect(dialog.open).toBe(true);
  });

  it('nothing closes it while aria-busy', () => {
    mount(html);
    const dialog = open();
    dialog.setAttribute('aria-busy', 'true');
    dialog.querySelector<HTMLButtonElement>('.nv-dialog__close')!.click();
    at(dialog, 'pointerdown', 20);
    at(dialog, 'click', 20);
    const cancel = new Event('cancel', { cancelable: true });
    dialog.dispatchEvent(cancel);
    expect(cancel.defaultPrevented).toBe(true);
    expect(dialog.open).toBe(true);
  });
});

it('Avatar puts the letters in place of a picture that fails to load, and keeps the name', () => {
  document.body.innerHTML = '<span class="nv-avatar" data-nv-fallback="N"><img src="/gone.png" alt="noba"></span>';
  Object.defineProperty(document.querySelector('img')!, 'complete', { value: false });
  stop = enhance();
  const avatar = document.querySelector('.nv-avatar')!;
  expect(avatar.querySelector('img')).not.toBeNull();
  avatar.querySelector('img')!.dispatchEvent(new Event('error'));
  expect(avatar.textContent).toBe('N');
  expect(avatar.getAttribute('role')).toBe('img');
  expect(avatar.getAttribute('aria-label')).toBe('noba');
});

describe('Tag input options', () => {
  const setup = (attrs: string) => {
    mount(`<button type="button" id="other"></button>${cases.tagInput.replace('class="nv-taginput"', `class="nv-taginput" ${attrs}`)}`);
    const root = document.querySelector<HTMLElement>('.nv-taginput')!;
    const input = root.querySelector<HTMLInputElement>('#tags')!;
    const enter = (text: string) => {
      input.value = text;
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    };
    const tags = () => [...root.querySelectorAll('.nv-taginput__tag')].map((li) => li.firstChild!.textContent);
    return { root, input, enter, tags };
  };

  it('stops at data-nv-max, keeps what was typed and hides the suggestions', () => {
    const { root, input, enter, tags } = setup('data-nv-max="2"');
    enter('b');
    enter('c');
    expect(tags()).toEqual(['design', 'b']);
    expect(input.value).toBe('c');
    expect(root.querySelector('.nv-taginput__add')).toBeNull();
  });

  it('adds on leaving the field with data-nv-blur, but not on moving to a suggestion', () => {
    const { root, input, tags } = setup('data-nv-blur=""');
    const leave = (to: Element) => input.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: to }));
    input.value = 'half';
    leave(root.querySelector('.nv-taginput__add')!);
    expect(tags()).toEqual(['design']);
    leave(document.querySelector('#other')!);
    expect(tags()).toEqual(['design', 'half']);
  });

  it('fires nv-pending while typing and once the text is added', () => {
    const { root, input, enter } = setup('');
    const seen: string[] = [];
    root.addEventListener('nv-pending', (e) => seen.push((e as CustomEvent<{ value: string }>).detail.value));
    input.value = 're';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    enter('react');
    expect(seen).toEqual(['re', '']);
  });

  it('follows a normalizer', () => {
    const { root, enter, tags } = setup('');
    setTagNormalizer(root, (all) => all.flatMap((t) => t.toLowerCase().split(/\s+/)));
    enter('Foo BAR');
    expect(tags()).toEqual(['design', 'foo', 'bar']);
  });
});
