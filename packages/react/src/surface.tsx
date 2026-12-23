'use client';

import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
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

export type CardProps = HTMLAttributes<HTMLElement> & {
  tone?: CardTone;
  /** Outer element. Defaults to <article> */
  as?: 'article' | 'section' | 'div' | 'li';
  /** Shows a round arrow at the bottom right (when the whole card is a link) */
  arrow?: boolean | ArrowVariant;
};

/** Colour-surface card, separated by colour with no border or shadow */
export function Card({ tone = '', as: Tag = 'article', arrow, className, children, ...rest }: CardProps) {
  const arrowVariant: ArrowVariant = arrow === true ? (tone === 'ink' ? '' : 'ink') : arrow || '';
  return (
    <Tag className={cx(cardClass(tone), className)} {...rest}>
      {children}
      {arrow && <Arrow variant={arrowVariant} />}
    </Tag>
  );
}

export type CardTitleProps = HTMLAttributes<HTMLHeadingElement> & {
  /** Heading level. Defaults to 3 */
  level?: 2 | 3 | 4;
  /** When given, the whole card becomes this link */
  href?: string;
};

export function CardTitle({ level = 3, href, className, children, ...rest }: CardTitleProps) {
  const H = `h${level}` as const;
  return (
    <H className={cx('nv-card__title', className)} {...rest}>
      {href ? (
        <a className="nv-card__link" href={href}>
          {children}
        </a>
      ) : (
        children
      )}
    </H>
  );
}

export function CardText({ className, ...rest }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cx('nv-card__text', className)} {...rest} />;
}

export function CardMedia({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('nv-card__media', className)} {...rest} />;
}

/** A row of small details such as date and tags */
export function Meta({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('nv-meta', className)} {...rest} />;
}

export type NoticeProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  tone?: DotTone;
  /** Text of the link at the right end */
  more?: ReactNode;
};

/** Notice band: a dot, words and a link on one line */
export function Notice({ tone = '', more, className, children, ...rest }: NoticeProps) {
  const t = useMessages();
  more ??= t.more;
  return (
    <a className={cx('nv-notice', className)} {...rest}>
      <Dot tone={tone} />
      <span>{children}</span>
      <span className="nv-notice__more">{more}</span>
    </a>
  );
}

export type AlertProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  variant?: AlertVariant;
  /** Leave it out when one sentence (children) says it all */
  title?: ReactNode;
};

/** Alert: the result of an action, or a caution. The variant is conveyed by colour, icon and heading */
export function Alert({ variant = 'info', title, role, className, children, ...rest }: AlertProps) {
  return (
    <div className={cx(alertClass(variant), className)} role={role ?? alertRole(variant)} {...rest}>
      <Icon name={alertIcon[variant]} />
      {title != null && <p className="nv-alert__title">{title}</p>}
      {children != null && <span>{children}</span>}
    </div>
  );
}
