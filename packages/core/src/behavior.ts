/**
 * ブラウザでの動き。各フレームワークの部品が mount 時に呼び、戻り値の関数で外す
 */

/**
 * ナビのドロップダウン（<details class="nv-dropdown">）。
 * 外を押す・Esc・フォーカスが外に出たら閉じ、ひとつ開いたら同じナビの他は閉じる
 */
export const bindDropdown = (details: HTMLDetailsElement): (() => void) => {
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
export const bindTooltip = (wrap: HTMLElement): (() => void) => {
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
export const bindCarousel = (root: HTMLElement): (() => void) => {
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
