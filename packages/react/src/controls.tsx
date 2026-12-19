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
  clampPercent,
  cx,
  sliderPercent,
  syncSlider,
  type IconName,
} from '@novalumo/ui-core';
import { Icon } from './icon.tsx';
import { useMessages } from './locale.tsx';

export type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean };

/** 絞り込みのチップ（切り替えボタン）。selected で aria-pressed を付ける */
export function Chip({ selected, className, ...rest }: ChipProps) {
  return <button type="button" className={cx('nv-chip', className)} aria-pressed={selected} {...rest} />;
}

export type ChipGroupProps = HTMLAttributes<HTMLDivElement> & { label: string };

/** チップの並び */
export function ChipGroup({ label, className, ...rest }: ChipGroupProps) {
  return <div role="group" aria-label={label} className={cx('nv-chips', className)} {...rest} />;
}

export type ProgressProps = HTMLAttributes<HTMLDivElement> & { value?: number; label: string };

/** 進み具合の線。value（0〜100）を省くと流れる帯 */
export function Progress({ value, label, className, style, ...rest }: ProgressProps) {
  if (value === undefined) {
    return (
      <div
        role="progressbar"
        aria-label={label}
        className={cx('nv-progress nv-progress--indeterminate', className)}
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
      className={cx('nv-progress', className)}
      style={{ '--value': v, ...style } as CSSProperties}
      {...rest}
    />
  );
}

export type SpinnerProps = HTMLAttributes<HTMLSpanElement> & { label?: string };

/** くるくる（読み込み中） */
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

/** スライダー（<input type="range">）。名前は aria-label か外の <label> で付ける */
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

/** ツールチップ。中のボタンなどに aria-describedby={id} を付ける。Esc で隠せる */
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

/** 区切り線。label で真ん中に文字 */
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
  /** アイコンの代わりに置く要素 */
  iconNode?: ReactNode;
  extended?: boolean;
  href?: string;
};

/** FAB（画面でいちばん大事な操作）。extended で文字も見せる */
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

/** 検索欄（虫めがね付き）。<form role="search"> の中に置く */
export function SearchField({ label, className, ...rest }: SearchFieldProps) {
  return (
    <div className={cx('nv-search', className)}>
      <Icon name="search" />
      <input type="search" className="nv-input" aria-label={label} {...rest} />
    </div>
  );
}

export type SegmentedProps = HTMLAttributes<HTMLDivElement> & { label: string };

/** セグメント: 1 つだけ選ぶ短い選択肢の並び。中に Segment を置き、同じ name で束ねる（矢印キーで選べる） */
export function Segmented({ label, className, ...rest }: SegmentedProps) {
  return <div role="radiogroup" aria-label={label} className={cx('nv-segmented', className)} {...rest} />;
}

export type SegmentProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { label: ReactNode };

/** セグメントの 1 つ（ネイティブのラジオ） */
export function Segment({ label, className, ...rest }: SegmentProps) {
  return (
    <label className={cx('nv-segmented__item', className)}>
      <input className="nv-visually-hidden" type="radio" {...rest} />
      <span>{label}</span>
    </label>
  );
}

export type CalendarProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onChange'> & {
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

export type ToolbarProps = HTMLAttributes<HTMLDivElement> & { label: string };

/** ツールバー: 操作ボタンの帯。Tab で入るのは 1 つで、中は左右・Home・End で移る。中は Button と ToolbarSeparator */
export function Toolbar({ label, className, ...rest }: ToolbarProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? bindToolbar(ref.current) : undefined), []);
  return <div ref={ref} role="toolbar" aria-label={label} className={cx('nv-toolbar', className)} {...rest} />;
}

/** ツールバーの区切り */
export function ToolbarSeparator({ className }: { className?: string }) {
  return <div role="separator" aria-orientation="vertical" className={cx('nv-toolbar__sep', className)} />;
}

export type TreeProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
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
export function Tree({ items, label, value, onValueChange, className, ...rest }: TreeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const handler = useRef(onValueChange);
  useEffect(() => {
    handler.current = onValueChange;
  });
  // 開け閉めを保つため、描き直すのは items が変わったときだけ（value は下の effect で合わせる）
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

/** カレンダー: 月の表から日を選ぶ。矢印・Home・End・PageUp・PageDown で日を移る。中身は core が描き、月を送るときも core が描き直す */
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
      // 中身は core が作る HTML（日付と、渡したラベルだけから作る）
      dangerouslySetInnerHTML={{ __html: html }}
      {...rest}
    />
  );
}
