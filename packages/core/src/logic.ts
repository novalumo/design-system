import type { StepState } from './types.ts';

export type PageItem = { type: 'page'; page: number; current: boolean } | { type: 'gap'; key: string };

/**
 * Page numbers for pagination: the first, the last, the current page and its neighbours, with “…” in between.
 * Example: current 6 / total 12 → 1 … 5 6 7 … 12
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

/** Targets of pagination's previous and next links; null at the ends */
export const paginationSteps = (current: number, total: number): { prev: number | null; next: number | null } => {
  if (total < 1) return { prev: null, next: null };
  const c = Math.min(Math.max(1, Math.trunc(current)), total);
  return { prev: c > 1 ? c - 1 : null, next: c < total ? c + 1 : null };
};

/** State of a step. current counts from 1 */
export const stepState = (index: number, current: number): StepState =>
  index + 1 < current ? 'done' : index + 1 === current ? 'current' : 'upcoming';

/** Attributes for a step's <li> */
export const stepAttrs = (state: StepState): Record<string, string> =>
  state === 'done' ? { 'data-done': '' } : state === 'current' ? { 'aria-current': 'step' } : {};

/** Tab keys: the next position for left, right, Home and End; null for other keys */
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

/** Clamps progress (%) to 0–100 */
export const clampPercent = (value: number): number => Math.min(100, Math.max(0, Number.isFinite(value) ? value : 0));

/** The first letter of a name, shown when an avatar has no picture */
export const nameInitial = (name?: string | null): string => [...(name ?? '').trim()][0]?.toUpperCase() ?? '';

let counter = 0;
/** An id for places without SSR. Use the framework's own id mechanism when there is one */
export const uid = (prefix = 'nv'): string => `${prefix}-${(++counter).toString(36)}`;

/** Fill percentage of a slider (0–100); 0 when min equals max */
export const sliderPercent = (value: number, min = 0, max = 100): number =>
  max === min ? 0 : clampPercent(((value - min) / (max - min)) * 100);
