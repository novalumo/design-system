'use client';

import type { AnchorHTMLAttributes, CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { avatarClass, clampPercent, countClass, cx, dotClass, type AvatarTone, type DotTone } from '@novalumo/ui-core';
import { useMessages } from './locale.tsx';

export type DotProps = { tone?: DotTone; className?: string };

/** Dot. Colour always goes with adjacent text */
export function Dot({ tone = '', className }: DotProps) {
  return <span className={cx(dotClass(tone), className)} aria-hidden="true" />;
}

export type TagProps = { tone?: DotTone } & (
  | (HTMLAttributes<HTMLSpanElement> & { href?: undefined })
  | (AnchorHTMLAttributes<HTMLAnchorElement> & { href: string })
);

/** Tag: a dot plus words, the only way to show category and state. With href it becomes a link (to a tag listing) */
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

/** A small fill for a count or NEW. Not for categories */
export function Count({ brand = false, className, ...rest }: CountProps) {
  return <span className={cx(countClass(brand), className)} {...rest} />;
}

export type AvatarProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: AvatarTone;
  /** Diameter (px) */
  size?: number;
  src?: string;
  /** Alt text for the image, or the name when only initials are shown */
  name?: string;
};

/** Round avatar. Shows initials without an image */
export function Avatar({ tone = '', size, src, name, className, style, children, ...rest }: AvatarProps) {
  const s = size ? ({ '--_size': `${size}px`, ...style } as CSSProperties) : style;
  return (
    <span className={cx(avatarClass(tone), className)} style={s} {...(!src && name ? { role: 'img', 'aria-label': name } : {})} {...rest}>
      {src ? <img src={src} alt={name ?? ''} /> : children}
    </span>
  );
}

/** Overlapping stack of avatars */
export function AvatarGroup({ className, ...rest }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={cx('nv-avatars', className)} {...rest} />;
}

export type RingProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
  /** 0〜100 */
  value: number;
  /** Accessible description. Defaults to “72 percent” */
  label?: string;
  /** Text shown inside. Defaults to “72%” */
  children?: ReactNode;
};

/** Progress ring. The number is also shown as text inside */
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

/** A large number and unit, with a label below */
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
