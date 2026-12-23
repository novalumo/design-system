import type { JSX } from '@solidjs/web';
import { createSignal, omit, onSettled } from 'solid-js';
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
import { withVars } from './util.ts';
import { useMessages } from './locale.tsx';

export type DotProps = { tone?: DotTone; class?: string };

/** Dot. Colour always goes with adjacent text */
export function Dot(props: DotProps) {
  return <span class={cx(dotClass(props.tone ?? ''), props.class)} aria-hidden="true" />;
}

type TagMarkProps = {
  tone?: DotTone;
  /** Shown in a circle of the tone's colour, in place of the dot */
  icon?: IconName;
  /** Element to use instead of the icon (an emoji and so on) */
  iconNode?: JSX.Element;
};

export type TagProps = TagMarkProps &
  ((JSX.HTMLAttributes<HTMLSpanElement> & { href?: undefined }) | (JSX.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }));

function TagMark(props: TagMarkProps) {
  return (
    <>
      {props.iconNode != null || props.icon ? (
        <span class={tagIconClass(props.tone ?? '')} aria-hidden="true">
          {props.iconNode ?? <Icon name={props.icon!} />}
        </span>
      ) : (
        <Dot tone={props.tone} />
      )}
    </>
  );
}

/** Tag: a dot or an icon plus words, the only way to show category and state. With href it becomes a link (to a tag listing) */
export function Tag(props: TagProps) {
  const rest = omit(props, 'tone', 'icon', 'iconNode', 'class', 'children');
  if (typeof props.href === 'string') {
    return (
      <a class={cx('nv-tag', props.class as string)} {...(rest as JSX.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        <TagMark tone={props.tone} icon={props.icon} iconNode={props.iconNode} />
        {props.children}
      </a>
    );
  }
  return (
    <span class={cx('nv-tag', props.class as string)} {...(rest as JSX.HTMLAttributes<HTMLSpanElement>)}>
      <TagMark tone={props.tone} icon={props.icon} iconNode={props.iconNode} />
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
  /** Passed to the image. Google's pictures need no-referrer */
  referrerPolicy?: JSX.ImgHTMLAttributes<HTMLImageElement>['referrerpolicy'];
};

/** Round avatar. Without an image, or when it can't be read, shows children or the first letter of name */
export function Avatar(props: AvatarProps) {
  const rest = omit(props, 'tone', 'size', 'src', 'name', 'referrerPolicy', 'class', 'style', 'children');
  const [failed, setFailed] = createSignal<string>();
  let img: HTMLImageElement | undefined;
  // The image may have failed before hydration, when nobody was listening
  onSettled(() => {
    if (img?.complete && img.naturalWidth === 0) setFailed(props.src);
  });
  const shown = () => (props.src && failed() !== props.src ? props.src : undefined);
  const named = () => (!shown() && props.name ? { role: 'img' as const, 'aria-label': props.name } : {});
  return (
    <span
      class={cx(avatarClass(props.tone ?? ''), props.class as string)}
      style={props.size ? withVars({ '--_size': `${props.size}px` }, props.style) : props.style}
      {...named()}
      {...rest}
    >
      {shown() ? (
        <img
          ref={(d) => (img = d)}
          src={shown()}
          alt={props.name ?? ''}
          referrerpolicy={props.referrerPolicy}
          onError={() => setFailed(props.src)}
        />
      ) : (
        (props.children ?? nameInitial(props.name))
      )}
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

export type StatProps = JSX.HTMLAttributes<HTMLDivElement> & {
  value: JSX.Element;
  unit?: JSX.Element;
  label: JSX.Element;
  icon?: IconName;
  /** Element to use instead of the icon (an emoji and so on) */
  iconNode?: JSX.Element;
  /** A pill with the icon and the number. The label is only for screen readers */
  inline?: boolean;
};

/** A large number and unit, with a label below. children are a note under the label (a comparison and so on) */
export function Stat(props: StatProps) {
  const rest = omit(props, 'value', 'unit', 'label', 'icon', 'iconNode', 'inline', 'class', 'children');
  return (
    <div class={cx(statClass(props.inline ?? false), props.class as string)} {...rest}>
      {(props.iconNode != null || props.icon) && (
        <span class="nv-stat__icon" aria-hidden="true">
          {props.iconNode ?? <Icon name={props.icon!} />}
        </span>
      )}
      <span class="nv-stat__value">
        {props.value}
        {props.unit != null && <small>{props.unit}</small>}
      </span>
      <span class={props.inline ? 'nv-visually-hidden' : 'nv-stat__label'}>{props.label}</span>
      {props.children != null && <span class="nv-stat__note">{props.children}</span>}
    </div>
  );
}
