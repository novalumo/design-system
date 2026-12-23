'use client';

import {
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type CSSProperties,
  type HTMLAttributes,
  type ImgHTMLAttributes,
  type ReactNode,
} from 'react';
import {
  avatarClass,
  clampPercent,
  countClass,
  cx,
  dotClass,
  nameInitial,
  statClass,
  tagIconClass,
  type AvatarTone,
  type DotTone,
  type IconName,
} from '@novalumo/ui-core';
import { Icon } from './icon.tsx';
import { useMessages } from './locale.tsx';

export type DotProps = { tone?: DotTone; className?: string };

/** Dot. Colour always goes with adjacent text */
export function Dot({ tone = '', className }: DotProps) {
  return <span className={cx(dotClass(tone), className)} aria-hidden="true" />;
}

type TagMarkProps = {
  tone?: DotTone;
  /** Shown in a circle of the tone's colour, in place of the dot */
  icon?: IconName;
  /** Element to use instead of the icon (an emoji and so on) */
  iconNode?: ReactNode;
};

export type TagProps = TagMarkProps &
  ((HTMLAttributes<HTMLSpanElement> & { href?: undefined }) | (AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }));

function TagMark({ tone = '', icon, iconNode }: TagMarkProps) {
  if (iconNode == null && !icon) return <Dot tone={tone} />;
  return (
    <span className={tagIconClass(tone)} aria-hidden="true">
      {iconNode ?? <Icon name={icon!} />}
    </span>
  );
}

/** Tag: a dot or an icon plus words, the only way to show category and state. With href it becomes a link (to a tag listing) */
export function Tag({ tone = '', icon, iconNode, className, children, ...rest }: TagProps) {
  if (typeof rest.href === 'string') {
    return (
      <a className={cx('nv-tag', className)} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        <TagMark tone={tone} icon={icon} iconNode={iconNode} />
        {children}
      </a>
    );
  }
  return (
    <span className={cx('nv-tag', className)} {...(rest as HTMLAttributes<HTMLSpanElement>)}>
      <TagMark tone={tone} icon={icon} iconNode={iconNode} />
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
  /** Passed to the image. Google's pictures need no-referrer */
  referrerPolicy?: ImgHTMLAttributes<HTMLImageElement>['referrerPolicy'];
};

/** Round avatar. Without an image, or when it can't be read, shows children or the first letter of name */
export function Avatar({ tone = '', size, src, name, referrerPolicy, className, style, children, ...rest }: AvatarProps) {
  const s = size ? ({ '--_size': `${size}px`, ...style } as CSSProperties) : style;
  const [failed, setFailed] = useState<string>();
  const img = useRef<HTMLImageElement>(null);
  // The image may have failed before hydration, when nobody was listening
  useEffect(() => {
    if (src && img.current?.complete && img.current.naturalWidth === 0) setFailed(src);
  }, [src]);
  const shown = src && failed !== src ? src : undefined;
  return (
    <span className={cx(avatarClass(tone), className)} style={s} {...(!shown && name ? { role: 'img', 'aria-label': name } : {})} {...rest}>
      {shown ? (
        <img ref={img} src={shown} alt={name ?? ''} referrerPolicy={referrerPolicy} onError={() => setFailed(shown)} />
      ) : (
        (children ?? nameInitial(name))
      )}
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

export type StatProps = HTMLAttributes<HTMLDivElement> & {
  value: ReactNode;
  unit?: ReactNode;
  label: ReactNode;
  icon?: IconName;
  /** Element to use instead of the icon (an emoji and so on) */
  iconNode?: ReactNode;
  /** A pill with the icon and the number. The label is only for screen readers */
  inline?: boolean;
};

/** A large number and unit, with a label below. children are a note under the label (a comparison and so on) */
export function Stat({ value, unit, label, icon, iconNode, inline = false, className, children, ...rest }: StatProps) {
  return (
    <div className={cx(statClass(inline), className)} {...rest}>
      {(iconNode != null || icon) && (
        <span className="nv-stat__icon" aria-hidden="true">
          {iconNode ?? <Icon name={icon!} />}
        </span>
      )}
      <span className="nv-stat__value">
        {value}
        {unit != null && <small>{unit}</small>}
      </span>
      <span className={inline ? 'nv-visually-hidden' : 'nv-stat__label'}>{label}</span>
      {children != null && <span className="nv-stat__note">{children}</span>}
    </div>
  );
}
