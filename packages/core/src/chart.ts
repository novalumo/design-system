/**
 * Small figures: heatmap, bar chart and gauge. core builds the inner HTML, and every framework puts the same markup in the outer element.
 * Every value is written out as text too, so nothing is conveyed by colour or length alone
 */
import { cx } from './cx.ts';
import { clampPercent } from './logic.ts';
import type { GaugeTone } from './types.ts';

const esc = (s: string): string => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** 0 is empty, 4 the darkest */
export type HeatmapLevel = 0 | 1 | 2 | 3 | 4;

export type HeatmapItem = {
  /** What the square stands for and its value (“Dec 23: 3 missions”). Read by screen readers and shown on hover */
  label: string;
  level: HeatmapLevel;
};

/** Level for a value: 0 only for nothing at all, 4 only once the goal is reached */
export const heatmapLevel = (value: number, goal: number): HeatmapLevel => {
  if (!(value > 0)) return 0;
  if (value >= goal) return 4;
  return Math.min(3, Math.floor((value / goal) * 3) + 1) as HeatmapLevel;
};

/** columns are the headings (weekdays), hidden from screen readers because each square's label says what it is */
export const heatmapHTML = (items: readonly HeatmapItem[], columns: readonly string[] = []): string => {
  const head = columns.length
    ? `<div class="nv-heatmap__head" aria-hidden="true">${columns.map((c) => `<span>${esc(c)}</span>`).join('')}</div>`
    : '';
  const cells = items
    .map(
      (i) =>
        `<li class="nv-heatmap__cell" data-level="${i.level}" title="${esc(i.label)}"><span class="nv-visually-hidden">${esc(i.label)}</span></li>`,
    )
    .join('');
  return `${head}<ul class="nv-heatmap__cells">${cells}</ul>`;
};

export type BarItem = {
  label: string;
  value: number;
  /** The figure above the bar. Defaults to the value */
  text?: string;
};

/** max is the value of a full bar. Without it, the largest value is */
export const barChartHTML = (items: readonly BarItem[], max?: number): string => {
  const top = max ?? Math.max(0, ...items.map((i) => i.value));
  return items
    .map((i) => {
      const pct = top > 0 ? Math.round(clampPercent((i.value / top) * 100) * 100) / 100 : 0;
      return `<li class="nv-bars__item" style="--value: ${pct}"><span class="nv-bars__label">${esc(i.label)}</span><span class="nv-bars__value">${esc(i.text ?? String(i.value))}</span><span class="nv-bars__track"></span></li>`;
    })
    .join('');
};

export type GaugeOptions = {
  value: number;
  /** The limit. Defaults to 100 */
  max?: number;
  /** What it measures. Change the words along with the tone, so the state does not rest on colour alone */
  label: string;
  /** The large figure. Defaults to the value */
  text?: string;
  /** A small note after the figure (“/ 50:00”) */
  note?: string;
};

export const gaugeClass = (tone: GaugeTone = ''): string => cx('nv-gauge', tone && `nv-gauge--${tone}`);

/** Height of the fill (0–100) */
export const gaugePercent = (value: number, max = 100): number => (max > 0 ? Math.round(clampPercent((value / max) * 100) * 100) / 100 : 0);

/** aria-valuenow has to stay within the limits; the real figure is in aria-valuetext */
export const gaugeAttrs = (o: GaugeOptions) =>
  ({
    role: 'meter',
    'aria-label': o.label,
    'aria-valuemin': 0,
    'aria-valuemax': o.max ?? 100,
    'aria-valuenow': Math.min(o.max ?? 100, Math.max(0, o.value)),
    'aria-valuetext': [o.text ?? String(o.value), o.note].filter(Boolean).join(' '),
  }) as const;

export const gaugeHTML = (o: GaugeOptions): string =>
  `<span class="nv-gauge__label">${esc(o.label)}</span><span class="nv-gauge__value">${esc(o.text ?? String(o.value))}${o.note ? `<small>${esc(o.note)}</small>` : ''}</span>`;
