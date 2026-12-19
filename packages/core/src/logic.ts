import type { StepState } from './types.ts';

export type PageItem = { type: 'page'; page: number; current: boolean } | { type: 'gap'; key: string };

/**
 * ページ送りに出す番号。最初・最後・いまのページとその前後を出し、間は「…」にする。
 * 例: current 6 / total 12 → 1 … 5 6 7 … 12
 */
export const paginationItems = (current: number, total: number, siblings = 1): PageItem[] => {
  if (total < 1) return [];
  const c = Math.min(Math.max(1, Math.trunc(current)), total);
  const pages = new Set<number>([1, total]);
  for (let p = c - siblings; p <= c + siblings; p++) if (p >= 1 && p <= total) pages.add(p);
  const sorted = [...pages].sort((a, b) => a - b);
  const items: PageItem[] = [];
  let prev = 0;
  for (const p of sorted) {
    if (p - prev === 2) items.push({ type: 'page', page: p - 1, current: false });
    else if (p - prev > 2) items.push({ type: 'gap', key: `gap-${prev}` });
    items.push({ type: 'page', page: p, current: p === c });
    prev = p;
  }
  return items;
};

/** ページ送りの「前へ」「次へ」の行き先。端では null */
export const paginationSteps = (current: number, total: number): { prev: number | null; next: number | null } => {
  if (total < 1) return { prev: null, next: null };
  const c = Math.min(Math.max(1, Math.trunc(current)), total);
  return { prev: c > 1 ? c - 1 : null, next: c < total ? c + 1 : null };
};

/** 手順の状態。current は 1 から数える */
export const stepState = (index: number, current: number): StepState =>
  index + 1 < current ? 'done' : index + 1 === current ? 'current' : 'upcoming';

/** 手順の <li> に付ける属性 */
export const stepAttrs = (state: StepState): Record<string, string> =>
  state === 'done' ? { 'data-done': '' } : state === 'current' ? { 'aria-current': 'step' } : {};

/** タブのキー操作: 左右・Home・End で次に選ぶ位置。対象外のキーは null */
export const nextTabIndex = (key: string, index: number, length: number): number | null => {
  if (length === 0) return null;
  switch (key) {
    case 'ArrowRight':
      return (index + 1) % length;
    case 'ArrowLeft':
      return (index - 1 + length) % length;
    case 'Home':
      return 0;
    case 'End':
      return length - 1;
    default:
      return null;
  }
};

/** 進み具合（%）を 0〜100 に丸める */
export const clampPercent = (value: number): number => Math.min(100, Math.max(0, Number.isFinite(value) ? value : 0));

let counter = 0;
/** SSR のない場面で使う id。フレームワークに id の仕組みがあればそちらを使う */
export const uid = (prefix = 'nv'): string => `${prefix}-${(++counter).toString(36)}`;

/** スライダーの塗りの割合（0〜100）。min と max が同じなら 0 */
export const sliderPercent = (value: number, min = 0, max = 100): number =>
  max === min ? 0 : clampPercent(((value - min) / (max - min)) * 100);
