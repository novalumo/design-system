/**
 * Astro の部品のブラウザ側の動き（部品の <script> から読み込む。Astro が 1 回だけ読み込むようまとめる）
 */
import { bindCarousel, bindDropdown, bindTooltip, isBackdropClick, syncSlider } from '@novalumo/ui-core';

const w = window as Window & { __nvAstroClient?: boolean };
if (!w.__nvAstroClient) {
  w.__nvAstroClient = true;

  // ダイアログ・ドロワー: data-nv-dialog-open="id" で開き、中の data-nv-dialog-close で閉じる。ドロワーは背景を押しても閉じる
  document.addEventListener('click', (e) => {
    const target = e.target as Element | null;
    const opener = target?.closest<HTMLElement>('[data-nv-dialog-open]');
    if (opener) {
      const d = document.getElementById(opener.dataset.nvDialogOpen ?? '');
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
    target?.closest('[data-nv-dialog-close]')?.closest('dialog')?.close();
  });

  // スライダーの塗りを値に合わせる
  document.addEventListener('input', (e) => {
    if (e.target instanceof HTMLInputElement && e.target.classList.contains('nv-slider')) syncSlider(e.target);
  });

  // ナビのドロップダウンとツールチップ。ページ遷移（View Transitions）のあとにも付け直す
  const bindAll = () => {
    for (const d of document.querySelectorAll<HTMLDetailsElement>('details.nv-dropdown:not([data-nv-bound])')) {
      d.dataset.nvBound = '';
      bindDropdown(d);
    }
    for (const t of document.querySelectorAll<HTMLElement>('.nv-tooltip:not([data-nv-bound])')) {
      t.dataset.nvBound = '';
      bindTooltip(t);
    }
    for (const c of document.querySelectorAll<HTMLElement>('.nv-carousel:not([data-nv-bound])')) {
      c.dataset.nvBound = '';
      bindCarousel(c);
    }
  };
  bindAll();
  document.addEventListener('astro:page-load', bindAll);
}
