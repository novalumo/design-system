import type { JSX } from '@solidjs/web';
import { createEffect, createMemo, createUniqueId, omit, onSettled, untrack } from 'solid-js';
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
import { ariaBool, callHandler, withVars } from './util.ts';
import { useMessages } from './locale.tsx';

export type ChipProps = JSX.ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean };

/** Filter chip (a toggle button). selected sets aria-pressed */
export function Chip(props: ChipProps) {
  const rest = omit(props, 'selected', 'class');
  return <button type="button" class={cx('nv-chip', props.class as string)} aria-pressed={ariaBool(props.selected)} {...rest} />;
}

export type ChipGroupProps = JSX.HTMLAttributes<HTMLDivElement> & { label: string };

/** A group of chips */
export function ChipGroup(props: ChipGroupProps) {
  const rest = omit(props, 'label', 'class');
  return <div role="group" aria-label={props.label} class={cx('nv-chips', props.class as string)} {...rest} />;
}

export type ProgressProps = JSX.HTMLAttributes<HTMLDivElement> & {
  value?: number;
  label: string;
  /** State colour. Say the state in label or in text next to the bar too */
  tone?: ProgressTone;
  size?: ProgressSize;
};

/** Progress bar. Without value (0–100), a moving band */
export function Progress(props: ProgressProps) {
  const rest = omit(props, 'value', 'label', 'tone', 'size', 'class', 'style');
  if (props.value === undefined) {
    return (
      <div
        role="progressbar"
        aria-label={props.label}
        class={cx(progressClass({ tone: props.tone, size: props.size, indeterminate: true }), props.class as string)}
        style={props.style}
        {...rest}
      />
    );
  }
  const v = () => clampPercent(props.value ?? 0);
  return (
    <div
      role="progressbar"
      aria-label={props.label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={v()}
      class={cx(progressClass({ tone: props.tone, size: props.size }), props.class as string)}
      style={withVars({ '--value': v() }, props.style)}
      {...rest}
    />
  );
}

export type HeatmapProps = Omit<JSX.HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** One square each, in reading order. level is 0–4 (heatmapLevel works it out from a goal) */
  items: HeatmapItem[];
  label: string;
  /** Headings above the squares (weekdays). Their number sets the number of columns, 7 by default */
  columns?: string[];
};

/** Heatmap: how much there was on each day, darker with more. core draws the contents */
export function Heatmap(props: HeatmapProps) {
  const rest = omit(props, 'items', 'label', 'columns', 'class', 'style');
  return (
    <div
      role="group"
      aria-label={props.label}
      class={cx('nv-heatmap', props.class as string)}
      style={withVars({ '--_cols': props.columns?.length || 7 }, props.style)}
      {...rest}
      innerHTML={heatmapHTML(props.items, props.columns)}
    />
  );
}

export type BarChartProps = Omit<JSX.HTMLAttributes<HTMLUListElement>, 'children'> & {
  items: BarItem[];
  label: string;
  /** The value of a full bar. Without it, the largest value is */
  max?: number;
};

/** Bar chart for a few figures side by side, with every figure written above its bar. core draws the contents */
export function BarChart(props: BarChartProps) {
  const rest = omit(props, 'items', 'label', 'max', 'class');
  return (
    <ul aria-label={props.label} class={cx('nv-bars', props.class as string)} {...rest} innerHTML={barChartHTML(props.items, props.max)} />
  );
}

export type GaugeProps = Omit<JSX.HTMLAttributes<HTMLDivElement>, 'children'> & GaugeOptions & { tone?: GaugeTone };

/** Gauge: a surface that fills up towards a limit (time spent, storage used). core draws the contents */
export function Gauge(props: GaugeProps) {
  const rest = omit(props, 'value', 'max', 'label', 'text', 'note', 'tone', 'class', 'style');
  return (
    <div
      {...gaugeAttrs(props)}
      class={cx(gaugeClass(props.tone), props.class as string)}
      style={withVars({ '--value': gaugePercent(props.value, props.max) }, props.style)}
      {...rest}
      innerHTML={gaugeHTML(props)}
    />
  );
}

export type SpinnerProps = JSX.HTMLAttributes<HTMLSpanElement> & { label?: string };

/** Spinner (loading) */
export function Spinner(props: SpinnerProps) {
  const t = useMessages();
  const rest = omit(props, 'label', 'class');
  return (
    <span role="status" class={cx('nv-spinner', props.class as string)} {...rest}>
      <span class="nv-visually-hidden">{props.label ?? t.loading}</span>
    </span>
  );
}

export type SliderProps = Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'min' | 'max'> & {
  value?: number;
  min?: number;
  max?: number;
};

/** Slider (<input type="range">). Name it with aria-label or an outer <label> */
export function Slider(props: SliderProps) {
  const rest = omit(props, 'value', 'min', 'max', 'class', 'style', 'onInput');
  const min = () => props.min ?? 0;
  const max = () => props.max ?? 100;
  return (
    <input
      type="range"
      class={cx('nv-slider', props.class as string)}
      min={min()}
      max={max()}
      value={props.value ?? 50}
      style={withVars({ '--_pct': `${sliderPercent(props.value ?? 50, min(), max())}%` }, props.style)}
      onInput={(e) => {
        syncSlider(e.currentTarget);
        callHandler(props.onInput, e);
      }}
      {...rest}
    />
  );
}

export type TooltipProps = Omit<JSX.HTMLAttributes<HTMLSpanElement>, 'id'> & { id: string; text: JSX.Element };

/** Tooltip. Put aria-describedby={id} on the button inside. Esc hides it */
export function Tooltip(props: TooltipProps) {
  const rest = omit(props, 'id', 'text', 'class', 'children');
  let el: HTMLSpanElement | undefined;
  onSettled(() => (el ? bindTooltip(el) : undefined));
  return (
    <span ref={(s) => (el = s)} class={cx('nv-tooltip', props.class as string)} {...rest}>
      {props.children}
      <span role="tooltip" id={props.id} class="nv-tooltip__bubble">
        {props.text}
      </span>
    </span>
  );
}

export type DividerProps = JSX.HTMLAttributes<HTMLElement> & { label?: JSX.Element };

/** Divider. label puts text in the middle */
export function Divider(props: DividerProps) {
  const rest = omit(props, 'label', 'class');
  if (props.label != null) {
    return (
      <div
        role="separator"
        class={cx('nv-divider nv-divider--label', props.class as string)}
        {...(rest as JSX.HTMLAttributes<HTMLDivElement>)}
      >
        <span>{props.label}</span>
      </div>
    );
  }
  return <hr class={cx('nv-divider', props.class as string)} {...(rest as JSX.HTMLAttributes<HTMLHRElement>)} />;
}

export type FabProps = JSX.ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  icon?: IconName;
  /** Element to use instead of the icon */
  iconNode?: JSX.Element;
  extended?: boolean;
  href?: string;
};

/** FAB (the most important action on the screen). extended shows the text too */
export function Fab(props: FabProps) {
  const rest = omit(props, 'label', 'icon', 'iconNode', 'extended', 'href', 'class');
  const cls = () => cx('nv-fab', props.extended && 'nv-fab--extended', props.class as string);
  const inner = () => (
    <>
      {props.iconNode ?? <Icon name={props.icon ?? 'plus'} />}
      {props.extended && <span>{props.label}</span>}
    </>
  );
  if (props.href) {
    return (
      <a
        class={cls()}
        href={props.href}
        aria-label={props.extended ? undefined : props.label}
        {...(rest as JSX.HTMLAttributes<HTMLAnchorElement>)}
      >
        {inner()}
      </a>
    );
  }
  return (
    <button type="button" class={cls()} aria-label={props.extended ? undefined : props.label} {...rest}>
      {inner()}
    </button>
  );
}

export type SearchFieldProps = Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'type'> & { label?: string };

/** Search field (with a magnifier). Place it inside <form role="search"> */
export function SearchField(props: SearchFieldProps) {
  const rest = omit(props, 'label', 'class');
  return (
    <div class={cx('nv-search', props.class as string)}>
      <Icon name="search" />
      <input type="search" class="nv-input" aria-label={props.label} {...rest} />
    </div>
  );
}

export type SegmentedProps = JSX.HTMLAttributes<HTMLDivElement> & { label: string };

/** Segmented: a row of short single-choice options. Put Segments inside, grouped by the same name (arrow keys choose) */
export function Segmented(props: SegmentedProps) {
  const rest = omit(props, 'label', 'class');
  return <div role="radiogroup" aria-label={props.label} class={cx('nv-segmented', props.class as string)} {...rest} />;
}

export type SegmentProps = Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'type'> & { label: JSX.Element };

/** One segment (a native radio) */
export function Segment(props: SegmentProps) {
  const rest = omit(props, 'label', 'class');
  return (
    <label class={cx('nv-segmented__item', props.class as string)}>
      <input class="nv-visually-hidden" type="radio" {...rest} />
      <span>{props.label}</span>
    </label>
  );
}

export type CalendarProps = Omit<JSX.HTMLAttributes<HTMLDivElement>, 'children' | 'onChange'> & {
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

export type ToolbarProps = JSX.HTMLAttributes<HTMLDivElement> & { label: string };

/** Toolbar: a strip of action buttons with one Tab stop; left, right, Home and End move inside. Contains Buttons and ToolbarSeparators */
export function Toolbar(props: ToolbarProps) {
  const rest = omit(props, 'label', 'class');
  let el: HTMLDivElement | undefined;
  onSettled(() => {
    if (el) return bindToolbar(el);
  });
  return <div ref={(d) => (el = d)} role="toolbar" aria-label={props.label} class={cx('nv-toolbar', props.class as string)} {...rest} />;
}

/** Toolbar separator */
export function ToolbarSeparator(props: { class?: string }) {
  return <div role="separator" aria-orientation="vertical" class={cx('nv-toolbar__sep', props.class)} />;
}

export type TreeProps = Omit<JSX.HTMLAttributes<HTMLDivElement>, 'children'> & {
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
export function Tree(props: TreeProps) {
  const rest = omit(props, 'items', 'label', 'value', 'onValueChange', 'class');
  let el: HTMLDivElement | undefined;
  const html = createMemo(() =>
    treeHTML(
      props.items,
      untrack(() => props.value),
    ),
  );
  createEffect(
    () => [props.value, html()] as const,
    ([value]) => {
      if (el) setTreeValue(el, value);
    },
  );
  onSettled(() => {
    if (!el) return;
    const root = el;
    const off = bindTree(root);
    const onChange = (e: Event) => props.onValueChange?.((e as CustomEvent<{ value: string }>).detail.value);
    root.addEventListener('nv-change', onChange);
    return () => {
      off();
      root.removeEventListener('nv-change', onChange);
    };
  });
  return (
    <div
      ref={(d) => (el = d)}
      role="tree"
      aria-label={props.label}
      class={cx('nv-tree', props.class as string)}
      data-nv-value={props.value}
      {...rest}
      innerHTML={html()}
    />
  );
}

/** Calendar: pick a day from a month grid. Arrows, Home, End, PageUp and PageDown move between days. core draws the contents and redraws them when the month changes */
export function Calendar(props: CalendarProps) {
  const t = useMessages();
  const rest = omit(props, 'id', 'value', 'month', 'min', 'max', 'today', 'label', 'prevLabel', 'nextLabel', 'onValueChange', 'class');
  const auto = `nv${createUniqueId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const cid = () => (typeof props.id === 'string' ? props.id : auto);
  let el: HTMLDivElement | undefined;
  onSettled(() => {
    if (!el) return;
    const root = el;
    const off = bindCalendar(root);
    const onChange = (e: Event) => props.onValueChange?.((e as CustomEvent<{ value: string }>).detail.value);
    root.addEventListener('nv-change', onChange);
    return () => {
      off();
      root.removeEventListener('nv-change', onChange);
    };
  });
  const html = () =>
    calendarHTML({
      id: cid(),
      value: props.value,
      month: props.month,
      min: props.min,
      max: props.max,
      today: props.today,
      prevLabel: props.prevLabel,
      nextLabel: props.nextLabel,
      locale: t.locale,
    });
  return (
    <div
      ref={(d) => (el = d)}
      id={cid()}
      class={cx('nv-calendar', props.class as string)}
      role="group"
      aria-label={props.label ?? t.date}
      data-nv-value={props.value}
      data-nv-month={props.month}
      data-nv-min={props.min}
      data-nv-max={props.max}
      data-nv-today={props.today}
      data-nv-prev-label={props.prevLabel}
      data-nv-next-label={props.nextLabel}
      data-nv-locale={t.locale}
      innerHTML={html()}
      {...rest}
    />
  );
}
