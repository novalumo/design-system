'use client';

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import {
  bindCalendar,
  bindToolbar,
  bindTree,
  calendarHTML,
  setTreeValue,
  treeHTML,
  type TreeNode,
  bindTooltip,
  barChartHTML,
  clampPercent,
  cx,
  gaugeAttrs,
  gaugeClass,
  gaugeHTML,
  gaugePercent,
  heatmapHTML,
  progressClass,
  type BarItem,
  type GaugeOptions,
  type GaugeTone,
  type HeatmapItem,
  type ProgressSize,
  type ProgressTone,
  sliderPercent,
  syncSlider,
  type IconName,
} from '@novalumo/ui-core';
import { Icon } from './icon.tsx';
import { useMessages } from './locale.tsx';

export type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean };

/** Filter chip (a toggle button). selected sets aria-pressed */
export function Chip({ selected, className, ...rest }: ChipProps) {
  return <button type="button" className={cx('nv-chip', className)} aria-pressed={selected} {...rest} />;
}

export type ChipGroupProps = HTMLAttributes<HTMLDivElement> & { label: string };

/** A group of chips */
export function ChipGroup({ label, className, ...rest }: ChipGroupProps) {
  return <div role="group" aria-label={label} className={cx('nv-chips', className)} {...rest} />;
}

export type ProgressProps = HTMLAttributes<HTMLDivElement> & {
  value?: number;
  label: string;
  /** State colour. Say the state in label or in text next to the bar too */
  tone?: ProgressTone;
  size?: ProgressSize;
};

/** Progress bar. Without value (0–100), a moving band */
export function Progress({ value, label, tone, size, className, style, ...rest }: ProgressProps) {
  if (value === undefined) {
    return (
      <div
        role="progressbar"
        aria-label={label}
        className={cx(progressClass({ tone, size, indeterminate: true }), className)}
        style={style}
        {...rest}
      />
    );
  }
  const v = clampPercent(value);
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={v}
      className={cx(progressClass({ tone, size }), className)}
      style={{ '--value': v, ...style } as CSSProperties}
      {...rest}
    />
  );
}

export type HeatmapProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** One square each, in reading order. level is 0–4 (heatmapLevel works it out from a goal) */
  items: HeatmapItem[];
  label: string;
  /** Headings above the squares (weekdays). Their number sets the number of columns, 7 by default */
  columns?: string[];
};

/** Heatmap: how much there was on each day, darker with more. core draws the contents */
export function Heatmap({ items, label, columns = [], className, style, ...rest }: HeatmapProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cx('nv-heatmap', className)}
      style={{ '--_cols': columns.length || 7, ...style } as CSSProperties}
      {...rest}
      dangerouslySetInnerHTML={{ __html: heatmapHTML(items, columns) }}
    />
  );
}

export type BarChartProps = Omit<HTMLAttributes<HTMLUListElement>, 'children'> & {
  items: BarItem[];
  label: string;
  /** The value of a full bar. Without it, the largest value is */
  max?: number;
};

/** Bar chart for a few figures side by side, with every figure written above its bar. core draws the contents */
export function BarChart({ items, label, max, className, ...rest }: BarChartProps) {
  return (
    <ul aria-label={label} className={cx('nv-bars', className)} {...rest} dangerouslySetInnerHTML={{ __html: barChartHTML(items, max) }} />
  );
}

export type GaugeProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & GaugeOptions & { tone?: GaugeTone };

/** Gauge: a surface that fills up towards a limit (time spent, storage used). core draws the contents */
export function Gauge({ value, max, label, text, note, tone, className, style, ...rest }: GaugeProps) {
  const o = { value, max, label, text, note };
  return (
    <div
      {...gaugeAttrs(o)}
      className={cx(gaugeClass(tone), className)}
      style={{ '--value': gaugePercent(value, max), ...style } as CSSProperties}
      {...rest}
      dangerouslySetInnerHTML={{ __html: gaugeHTML(o) }}
    />
  );
}

export type SpinnerProps = HTMLAttributes<HTMLSpanElement> & { label?: string };

/** Spinner (loading) */
export function Spinner({ label, className, ...rest }: SpinnerProps) {
  const t = useMessages();
  label ??= t.loading;
  return (
    <span role="status" className={cx('nv-spinner', className)} {...rest}>
      <span className="nv-visually-hidden">{label}</span>
    </span>
  );
}

export type SliderProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'defaultValue' | 'min' | 'max'> & {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
};

/** Slider (<input type="range">). Name it with aria-label or an outer <label> */
export function Slider({ value, defaultValue, min = 0, max = 100, className, style, onInput, ...rest }: SliderProps) {
  const pct = sliderPercent(value ?? defaultValue ?? 50, min, max);
  return (
    <input
      type="range"
      className={cx('nv-slider', className)}
      min={min}
      max={max}
      value={value}
      defaultValue={value === undefined ? (defaultValue ?? 50) : undefined}
      style={{ '--_pct': `${pct}%`, ...style } as CSSProperties}
      onInput={(e) => {
        syncSlider(e.currentTarget);
        onInput?.(e);
      }}
      {...rest}
    />
  );
}

export type TooltipProps = HTMLAttributes<HTMLSpanElement> & { id: string; text: ReactNode };

/** Tooltip. Put aria-describedby={id} on the button inside. Esc hides it */
export function Tooltip({ id, text, className, children, ...rest }: TooltipProps) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => (ref.current ? bindTooltip(ref.current) : undefined), []);
  return (
    <span ref={ref} className={cx('nv-tooltip', className)} {...rest}>
      {children}
      <span role="tooltip" id={id} className="nv-tooltip__bubble">
        {text}
      </span>
    </span>
  );
}

export type DividerProps = HTMLAttributes<HTMLElement> & { label?: ReactNode };

/** Divider. label puts text in the middle */
export function Divider({ label, className, ...rest }: DividerProps) {
  if (label != null) {
    return (
      <div role="separator" className={cx('nv-divider nv-divider--label', className)} {...rest}>
        <span>{label}</span>
      </div>
    );
  }
  return <hr className={cx('nv-divider', className)} {...rest} />;
}

export type FabProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  icon?: IconName;
  /** Element to use instead of the icon */
  iconNode?: ReactNode;
  extended?: boolean;
  href?: string;
};

/** FAB (the most important action on the screen). extended shows the text too */
export function Fab({ label, icon = 'plus', iconNode, extended = false, href, className, ...rest }: FabProps) {
  const cls = cx('nv-fab', extended && 'nv-fab--extended', className);
  const inner = (
    <>
      {iconNode ?? <Icon name={icon} />}
      {extended && <span>{label}</span>}
    </>
  );
  if (href) {
    return (
      <a className={cls} href={href} aria-label={extended ? undefined : label} {...(rest as HTMLAttributes<HTMLAnchorElement>)}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" className={cls} aria-label={extended ? undefined : label} {...rest}>
      {inner}
    </button>
  );
}

export type SearchFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { label?: string };

/** Search field (with a magnifier). Place it inside <form role="search"> */
export function SearchField({ label, className, ...rest }: SearchFieldProps) {
  return (
    <div className={cx('nv-search', className)}>
      <Icon name="search" />
      <input type="search" className="nv-input" aria-label={label} {...rest} />
    </div>
  );
}

export type SegmentedProps = HTMLAttributes<HTMLDivElement> & { label: string };

/** Segmented: a row of short single-choice options. Put Segments inside, grouped by the same name (arrow keys choose) */
export function Segmented({ label, className, ...rest }: SegmentedProps) {
  return <div role="radiogroup" aria-label={label} className={cx('nv-segmented', className)} {...rest} />;
}

export type SegmentProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { label: ReactNode };

/** One segment (a native radio) */
export function Segment({ label, className, ...rest }: SegmentProps) {
  return (
    <label className={cx('nv-segmented__item', className)}>
      <input className="nv-visually-hidden" type="radio" {...rest} />
      <span>{label}</span>
    </label>
  );
}

export type CalendarProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onChange'> & {
  /** The chosen day (YYYY-MM-DD) */
  value?: string;
  /** The first month to show (YYYY-MM). Defaults to the month of value or today */
  month?: string;
  /** The first and last days that can be chosen (YYYY-MM-DD) */
  min?: string;
  max?: string;
  /** Today (YYYY-MM-DD). Defaults to the device's today */
  today?: string;
  /** Accessible name of the group */
  label?: string;
  prevLabel?: string;
  nextLabel?: string;
  /** When a day is chosen */
  onValueChange?: (value: string) => void;
};

export type ToolbarProps = HTMLAttributes<HTMLDivElement> & { label: string };

/** Toolbar: a strip of action buttons with one Tab stop; left, right, Home and End move inside. Contains Buttons and ToolbarSeparators */
export function Toolbar({ label, className, ...rest }: ToolbarProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? bindToolbar(ref.current) : undefined), []);
  return <div ref={ref} role="toolbar" aria-label={label} className={cx('nv-toolbar', className)} {...rest} />;
}

/** Toolbar separator */
export function ToolbarSeparator({ className }: { className?: string }) {
  return <div role="separator" aria-orientation="vertical" className={cx('nv-toolbar__sep', className)} />;
}

export type TreeProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  items: TreeNode[];
  label: string;
  /** value of the chosen item */
  value?: string;
  onValueChange?: (value: string) => void;
};

/**
 * Tree: pick one item from a nested list. Up and Down move, Right opens, Left closes. Items with children only toggle.
 * core draws the contents. Expansion is left to the DOM, and a changed value is synced without redrawing
 */
export function Tree({ items, label, value, onValueChange, className, ...rest }: TreeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const handler = useRef(onValueChange);
  useEffect(() => {
    handler.current = onValueChange;
  });
  // To keep expansion state, redraw only when items change (value is synced by the effect below)
  // oxlint-disable-next-line react/memo-dependencies, react-hooks/exhaustive-deps
  const html = useMemo(() => treeHTML(items, value), [items]);
  useEffect(() => {
    if (ref.current) setTreeValue(ref.current, value);
  }, [value]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const off = bindTree(el);
    const onChange = (e: Event) => handler.current?.((e as CustomEvent<{ value: string }>).detail.value);
    el.addEventListener('nv-change', onChange);
    return () => {
      off();
      el.removeEventListener('nv-change', onChange);
    };
  }, []);
  return (
    <div
      ref={ref}
      role="tree"
      aria-label={label}
      className={cx('nv-tree', className)}
      data-nv-value={value}
      {...rest}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/** Calendar: pick a day from a month grid. Arrows, Home, End, PageUp and PageDown move between days. core draws the contents and redraws them when the month changes */
export function Calendar({
  id,
  value,
  month,
  min,
  max,
  today,
  label,
  prevLabel,
  nextLabel,
  onValueChange,
  className,
  ...rest
}: CalendarProps) {
  const t = useMessages();
  label ??= t.date;
  const auto = useId();
  const cid = id ?? `nv${auto.replace(/:/g, '')}`;
  const ref = useRef<HTMLDivElement>(null);
  const handler = useRef(onValueChange);
  useEffect(() => {
    handler.current = onValueChange;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const off = bindCalendar(el);
    const onChange = (e: Event) => handler.current?.((e as CustomEvent<{ value: string }>).detail.value);
    el.addEventListener('nv-change', onChange);
    return () => {
      off();
      el.removeEventListener('nv-change', onChange);
    };
  }, []);
  const html = calendarHTML({ id: cid, value, month, min, max, today, prevLabel, nextLabel, locale: t.locale });
  return (
    <div
      ref={ref}
      id={cid}
      className={cx('nv-calendar', className)}
      role="group"
      aria-label={label}
      data-nv-value={value}
      data-nv-month={month}
      data-nv-min={min}
      data-nv-max={max}
      data-nv-today={today}
      data-nv-prev-label={prevLabel}
      data-nv-next-label={nextLabel}
      data-nv-locale={t.locale}
      // The contents are HTML built by core (only from dates and the labels passed in)
      dangerouslySetInnerHTML={{ __html: html }}
      {...rest}
    />
  );
}
