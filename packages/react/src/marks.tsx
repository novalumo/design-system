import type { AnchorHTMLAttributes, CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { avatarClass, clampPercent, countClass, cx, dotClass, type AvatarTone, type DotTone } from '@novalumo/ui-core';
import { useMessages } from './locale.tsx';

export type DotProps = { tone?: DotTone; className?: string };

/** 点。色は必ず隣の文字と一緒に使う */
export function Dot({ tone = '', className }: DotProps) {
  return <span className={cx(dotClass(tone), className)} aria-hidden="true" />;
}

export type TagProps = { tone?: DotTone } & (
  | (HTMLAttributes<HTMLSpanElement> & { href?: undefined })
  | (AnchorHTMLAttributes<HTMLAnchorElement> & { href: string })
);

/** タグ: 点 + ことば。分類と状態はこれだけで示す。href を渡すとリンク（タグの一覧へ）になる */
export function Tag({ tone = '', className, children, ...rest }: TagProps) {
  if (typeof rest.href === 'string') {
    return (
      <a className={cx('nv-tag', className)} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        <Dot tone={tone} />
        {children}
      </a>
    );
  }
  return (
    <span className={cx('nv-tag', className)} {...(rest as HTMLAttributes<HTMLSpanElement>)}>
      <Dot tone={tone} />
      {children}
    </span>
  );
}

export type CountProps = HTMLAttributes<HTMLSpanElement> & { brand?: boolean };

/** 件数や NEW の小さな塗り。分類には使わない */
export function Count({ brand = false, className, ...rest }: CountProps) {
  return <span className={cx(countClass(brand), className)} {...rest} />;
}

export type AvatarProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: AvatarTone;
  /** 直径（px） */
  size?: number;
  src?: string;
  /** 画像の代替テキスト、または頭文字だけのときの名前 */
  name?: string;
};

/** 丸いアバター。画像がなければ頭文字を出す */
export function Avatar({ tone = '', size, src, name, className, style, children, ...rest }: AvatarProps) {
  const s = size ? ({ '--_size': `${size}px`, ...style } as CSSProperties) : style;
  return (
    <span className={cx(avatarClass(tone), className)} style={s} {...(!src && name ? { role: 'img', 'aria-label': name } : {})} {...rest}>
      {src ? <img src={src} alt={name ?? ''} /> : children}
    </span>
  );
}

/** アバターを重ねて並べる */
export function AvatarGroup({ className, ...rest }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={cx('nv-avatars', className)} {...rest} />;
}

export type RingProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
  /** 0〜100 */
  value: number;
  /** 読み上げ用の説明。省略すると「72 パーセント」 */
  label?: string;
  /** 中に出す文字。省略すると「72%」 */
  children?: ReactNode;
};

/** 進み具合の輪。数値は中の文字でも示す */
export function Ring({ value, label, className, style, children, ...rest }: RingProps) {
  const v = clampPercent(value);
  const t = useMessages();
  return (
    <span
      className={cx('nv-ring', className)}
      style={{ '--value': v, ...style } as CSSProperties}
      role="img"
      aria-label={label ?? t.percent(v)}
      {...rest}
    >
      {children ?? `${v}%`}
    </span>
  );
}

export type StatProps = HTMLAttributes<HTMLDivElement> & { value: ReactNode; unit?: ReactNode; label: ReactNode };

/** 大きな数字と単位、下にラベル */
export function Stat({ value, unit, label, className, ...rest }: StatProps) {
  return (
    <div className={cx('nv-stat', className)} {...rest}>
      <span className="nv-stat__value">
        {value}
        {unit != null && <small>{unit}</small>}
      </span>
      <span className="nv-stat__label">{label}</span>
    </div>
  );
}
