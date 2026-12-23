import { Dynamic, type JSX } from '@solidjs/web';
import { omit } from 'solid-js';
import {
  alertClass,
  alertIcon,
  alertRole,
  cardClass,
  cx,
  type AlertVariant,
  type ArrowVariant,
  type CardTone,
  type DotTone,
} from '@novalumo/ui-core';
import { Arrow, Icon } from './icon.tsx';
import { Dot } from './marks.tsx';
import { useMessages } from './locale.tsx';

export type CardProps = JSX.HTMLAttributes<HTMLElement> & {
  tone?: CardTone;
  /** Outer element. Defaults to <article> */
  as?: 'article' | 'section' | 'div' | 'li';
  /** Shows a round arrow at the bottom right (when the whole card is a link) */
  arrow?: boolean | ArrowVariant;
};

/** Colour-surface card, separated by colour with no border or shadow */
export function Card(props: CardProps) {
  const rest = omit(props, 'tone', 'as', 'arrow', 'class', 'children');
  const arrowVariant = (): ArrowVariant => (props.arrow === true ? (props.tone === 'ink' ? '' : 'ink') : props.arrow || '');
  return (
    <Dynamic component={props.as ?? 'article'} class={cx(cardClass(props.tone ?? ''), props.class as string)} {...rest}>
      {props.children}
      {props.arrow && <Arrow variant={arrowVariant()} />}
    </Dynamic>
  );
}

export type CardTitleProps = JSX.HTMLAttributes<HTMLHeadingElement> & {
  /** Heading level. Defaults to 3 */
  level?: 2 | 3 | 4;
  /** When given, the whole card becomes this link */
  href?: string;
};

export function CardTitle(props: CardTitleProps) {
  const rest = omit(props, 'level', 'href', 'class', 'children');
  return (
    <Dynamic component={`h${props.level ?? 3}`} class={cx('nv-card__title', props.class as string)} {...rest}>
      {props.href ? (
        <a class="nv-card__link" href={props.href}>
          {props.children}
        </a>
      ) : (
        props.children
      )}
    </Dynamic>
  );
}

export function CardText(props: JSX.HTMLAttributes<HTMLParagraphElement>) {
  const rest = omit(props, 'class');
  return <p class={cx('nv-card__text', props.class as string)} {...rest} />;
}

export function CardMedia(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const rest = omit(props, 'class');
  return <div class={cx('nv-card__media', props.class as string)} {...rest} />;
}

/** A row of small details such as date and tags */
export function Meta(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const rest = omit(props, 'class');
  return <div class={cx('nv-meta', props.class as string)} {...rest} />;
}

export type NoticeProps = JSX.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  tone?: DotTone;
  /** Text of the link at the right end */
  more?: JSX.Element;
};

/** Notice band: a dot, words and a link on one line */
export function Notice(props: NoticeProps) {
  const t = useMessages();
  const rest = omit(props, 'tone', 'more', 'class', 'children');
  return (
    <a class={cx('nv-notice', props.class as string)} {...rest}>
      <Dot tone={props.tone} />
      <span>{props.children}</span>
      <span class="nv-notice__more">{props.more ?? t.more}</span>
    </a>
  );
}

export type AlertProps = Omit<JSX.HTMLAttributes<HTMLDivElement>, 'title'> & {
  variant?: AlertVariant;
  /** Leave it out when one sentence (children) says it all */
  title?: JSX.Element;
};

/** Alert: the result of an action, or a caution. The variant is conveyed by colour, icon and heading */
export function Alert(props: AlertProps) {
  const rest = omit(props, 'variant', 'title', 'role', 'class', 'children');
  const variant = () => props.variant ?? 'info';
  return (
    <div class={cx(alertClass(variant()), props.class as string)} role={props.role ?? alertRole(variant())} {...rest}>
      <Icon name={alertIcon[variant()]} />
      {props.title != null && <p class="nv-alert__title">{props.title}</p>}
      {props.children != null && <span>{props.children}</span>}
    </div>
  );
}
