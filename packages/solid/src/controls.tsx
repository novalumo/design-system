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
  clampPercent,
  cx,
  sliderPercent,
  syncSlider,
  type IconName,
} from '@novalumo/ui-core';
import { Icon } from './icon.tsx';
import { ariaBool, callHandler, withVars } from './util.ts';
import { useMessages } from './locale.tsx';

export type ChipProps = JSX.ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean };

/** 絞り込みのチップ（切り替えボタン）。selected で aria-pressed を付ける */
export function Chip(props: ChipProps) {
  const rest = omit(props, 'selected', 'class');
  return <button type="button" class={cx('nv-chip', props.class as string)} aria-pressed={ariaBool(props.selected)} {...rest} />;
}

export type ChipGroupProps = JSX.HTMLAttributes<HTMLDivElement> & { label: string };

/** チップの並び */
export function ChipGroup(props: ChipGroupProps) {
  const rest = omit(props, 'label', 'class');
  return <div role="group" aria-label={props.label} class={cx('nv-chips', props.class as string)} {...rest} />;
}

export type ProgressProps = JSX.HTMLAttributes<HTMLDivElement> & { value?: number; label: string };

/** 進み具合の線。value（0〜100）を省くと流れる帯 */
export function Progress(props: ProgressProps) {
  const rest = omit(props, 'value', 'label', 'class', 'style');
  if (props.value === undefined) {
    return (
      <div
        role="progressbar"
        aria-label={props.label}
        class={cx('nv-progress nv-progress--indeterminate', props.class as string)}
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
      class={cx('nv-progress', props.class as string)}
      style={withVars({ '--value': v() }, props.style)}
      {...rest}
    />
  );
}

export type SpinnerProps = JSX.HTMLAttributes<HTMLSpanElement> & { label?: string };

/** くるくる（読み込み中） */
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

/** スライダー（<input type="range">）。名前は aria-label か外の <label> で付ける */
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

/** ツールチップ。中のボタンなどに aria-describedby={id} を付ける。Esc で隠せる */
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

/** 区切り線。label で真ん中に文字 */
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
  /** アイコンの代わりに置く要素 */
  iconNode?: JSX.Element;
  extended?: boolean;
  href?: string;
};

/** FAB（画面でいちばん大事な操作）。extended で文字も見せる */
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

/** 検索欄（虫めがね付き）。<form role="search"> の中に置く */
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

/** セグメント: 1 つだけ選ぶ短い選択肢の並び。中に Segment を置き、同じ name で束ねる（矢印キーで選べる） */
export function Segmented(props: SegmentedProps) {
  const rest = omit(props, 'label', 'class');
  return <div role="radiogroup" aria-label={props.label} class={cx('nv-segmented', props.class as string)} {...rest} />;
}

export type SegmentProps = Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'type'> & { label: JSX.Element };

/** セグメントの 1 つ（ネイティブのラジオ） */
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
  /** 選んでいる日（YYYY-MM-DD） */
  value?: string;
  /** 最初に出す月（YYYY-MM）。省くと value か今日の月 */
  month?: string;
  /** 選べる最初の日・最後の日（YYYY-MM-DD） */
  min?: string;
  max?: string;
  /** 今日（YYYY-MM-DD）。省くと端末の今日 */
  today?: string;
  /** まとまりの読み上げ名 */
  label?: string;
  prevLabel?: string;
  nextLabel?: string;
  /** 日を選んだとき */
  onValueChange?: (value: string) => void;
};

export type ToolbarProps = JSX.HTMLAttributes<HTMLDivElement> & { label: string };

/** ツールバー: 操作ボタンの帯。Tab で入るのは 1 つで、中は左右・Home・End で移る。中は Button と ToolbarSeparator */
export function Toolbar(props: ToolbarProps) {
  const rest = omit(props, 'label', 'class');
  let el: HTMLDivElement | undefined;
  onSettled(() => {
    if (el) return bindToolbar(el);
  });
  return <div ref={(d) => (el = d)} role="toolbar" aria-label={props.label} class={cx('nv-toolbar', props.class as string)} {...rest} />;
}

/** ツールバーの区切り */
export function ToolbarSeparator(props: { class?: string }) {
  return <div role="separator" aria-orientation="vertical" class={cx('nv-toolbar__sep', props.class)} />;
}

export type TreeProps = Omit<JSX.HTMLAttributes<HTMLDivElement>, 'children'> & {
  items: TreeNode[];
  label: string;
  /** 選んでいる項目の value */
  value?: string;
  onValueChange?: (value: string) => void;
};

/**
 * ツリー: 入れ子の一覧から 1 つを選ぶ。上下で移り、右で開く・左で閉じる。子を持つ項目は開け閉めだけ。
 * 中身は core が描く。開け閉めは DOM に任せ、value が変わっても描き直さずに合わせる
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

/** カレンダー: 月の表から日を選ぶ。矢印・Home・End・PageUp・PageDown で日を移る。中身は core が描き、月を送るときも core が描き直す */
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
