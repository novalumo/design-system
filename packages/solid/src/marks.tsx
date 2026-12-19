import type { JSX } from '@solidjs/web';
import { omit } from 'solid-js';
import { avatarClass, clampPercent, countClass, cx, dotClass, type AvatarTone, type DotTone } from '@novalumo/ui-core';
import { withVars } from './util.ts';
import { useMessages } from './locale.tsx';

export type DotProps = { tone?: DotTone; class?: string };

/** Dot. Colour always goes with adjacent text */
export function Dot(props: DotProps) {
  return <span class={cx(dotClass(props.tone ?? ''), props.class)} aria-hidden="true" />;
}

export type TagProps = { tone?: DotTone } & (
  | (JSX.HTMLAttributes<HTMLSpanElement> & { href?: undefined })
  | (JSX.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string })
);

/** Tag: a dot plus words, the only way to show category and state. With href it becomes a link (to a tag listing) */
export function Tag(props: TagProps) {
  const rest = omit(props, 'tone', 'class', 'children');
  if (typeof props.href === 'string') {
    return (
      <a class={cx('nv-tag', props.class as string)} {...(rest as JSX.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        <Dot tone={props.tone} />
        {props.children}
      </a>
    );
  }
  return (
    <span class={cx('nv-tag', props.class as string)} {...(rest as JSX.HTMLAttributes<HTMLSpanElement>)}>
      <Dot tone={props.tone} />
      {props.children}
    </span>
  );
}

export type CountProps = JSX.HTMLAttributes<HTMLSpanElement> & { brand?: boolean };

/** A small fill for a count or NEW. Not for categories */
export function Count(props: CountProps) {
  const rest = omit(props, 'brand', 'class');
  return <span class={cx(countClass(props.brand ?? false), props.class as string)} {...rest} />;
}

export type AvatarProps = JSX.HTMLAttributes<HTMLSpanElement> & {
  tone?: AvatarTone;
  /** Diameter (px) */
  size?: number;
  src?: string;
  /** Alt text for the image, or the name when only initials are shown */
  name?: string;
};

/** Round avatar. Shows initials without an image */
export function Avatar(props: AvatarProps) {
  const rest = omit(props, 'tone', 'size', 'src', 'name', 'class', 'style', 'children');
  const named = () => (!props.src && props.name ? { role: 'img' as const, 'aria-label': props.name } : {});
  return (
    <span
      class={cx(avatarClass(props.tone ?? ''), props.class as string)}
      style={props.size ? withVars({ '--_size': `${props.size}px` }, props.style) : props.style}
      {...named()}
      {...rest}
    >
      {props.src ? <img src={props.src} alt={props.name ?? ''} /> : props.children}
    </span>
  );
}

/** Overlapping stack of avatars */
export function AvatarGroup(props: JSX.HTMLAttributes<HTMLSpanElement>) {
  const rest = omit(props, 'class');
  return <span class={cx('nv-avatars', props.class as string)} {...rest} />;
}

export type RingProps = Omit<JSX.HTMLAttributes<HTMLSpanElement>, 'children'> & {
  /** 0〜100 */
  value: number;
  /** Accessible description. Defaults to “72 percent” */
  label?: string;
  /** Text shown inside. Defaults to “72%” */
  children?: JSX.Element;
};

/** Progress ring. The number is also shown as text inside */
export function Ring(props: RingProps) {
  const t = useMessages();
  const rest = omit(props, 'value', 'label', 'class', 'style', 'children');
  const v = () => clampPercent(props.value);
  return (
    <span
      class={cx('nv-ring', props.class as string)}
      style={withVars({ '--value': v() }, props.style)}
      role="img"
      aria-label={props.label ?? t.percent(v())}
      {...rest}
    >
      {props.children ?? `${v()}%`}
    </span>
  );
}

export type StatProps = Omit<JSX.HTMLAttributes<HTMLDivElement>, 'children'> & {
  value: JSX.Element;
  unit?: JSX.Element;
  label: JSX.Element;
};

/** A large number and unit, with a label below */
export function Stat(props: StatProps) {
  const rest = omit(props, 'value', 'unit', 'label', 'class');
  return (
    <div class={cx('nv-stat', props.class as string)} {...rest}>
      <span class="nv-stat__value">
        {props.value}
        {props.unit != null && <small>{props.unit}</small>}
      </span>
      <span class="nv-stat__label">{props.label}</span>
    </div>
  );
}
