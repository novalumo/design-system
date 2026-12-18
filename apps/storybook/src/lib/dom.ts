/** HTML 文字列から要素を 1 つ作る。動きを付けたい見本で使う */
export const el = <T extends HTMLElement = HTMLElement>(html: string): T => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild as T;
};

/** クラス名をつなぐ（偽の値は飛ばす） */
export const cx = (...names: Array<string | false | null | undefined>): string => names.filter(Boolean).join(' ');

/** スイッチ（role="switch"）を押したら aria-checked を切り替える */
export const wireSwitches = (root: ParentNode): void => {
  for (const s of root.querySelectorAll<HTMLButtonElement>('.nv-switch')) {
    s.addEventListener('click', () => s.setAttribute('aria-checked', String(s.getAttribute('aria-checked') !== 'true')));
  }
};

/** タブ（role="tablist"）: クリックと左右キーで選ぶ */
export const wireTabs = (root: ParentNode): void => {
  for (const list of root.querySelectorAll('[role=tablist]')) {
    const tabs = [...list.querySelectorAll<HTMLElement>('[role=tab]')];
    const select = (t: HTMLElement): void => {
      for (const x of tabs) {
        const on = x === t;
        x.setAttribute('aria-selected', String(on));
        x.tabIndex = on ? 0 : -1;
      }
      t.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') select(tabs[(i + 1) % tabs.length]!);
        if (e.key === 'ArrowLeft') select(tabs[(i - 1 + tabs.length) % tabs.length]!);
      });
    });
  }
};
