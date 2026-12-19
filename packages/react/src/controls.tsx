import {
  useEffect,
  useRef,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { bindTooltip, clampPercent, cx, sliderPercent, syncSlider, type IconName } from '@novalumo/ui-core';
import { Icon } from './icon.tsx';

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
export function Spinner({ label = '読み込み中', className, ...rest }: SpinnerProps) {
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
