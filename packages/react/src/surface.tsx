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
  /** 外側の要素。既定は <article> */
  as?: 'article' | 'section' | 'div' | 'li';
  /** 右下に丸い矢印を出す（カード全体をリンクにするとき） */
  arrow?: boolean | ArrowVariant;
};

/** 色面のカード。区切りは色で付け、枠と影は付けない */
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
  /** 見出しのレベル。既定は 3 */
  level?: 2 | 3 | 4;
  /** 渡すとカード全体がこのリンクになる */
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

/** 日付・タグなどの小さな情報の並び */
export function Meta({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('nv-meta', className)} {...rest} />;
}

export type NoticeProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  tone?: DotTone;
  /** 右端のリンクの文言 */
  more?: ReactNode;
};

/** お知らせの帯。1 行で「点・ことば・リンク」 */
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
  title: ReactNode;
};

/** アラート: 操作の結果や注意。種類は色・アイコン・見出しで伝える */
export function Alert({ variant = 'info', title, role, className, children, ...rest }: AlertProps) {
  return (
    <div className={cx(alertClass(variant), className)} role={role ?? alertRole(variant)} {...rest}>
      <Icon name={alertIcon[variant]} />
      <p className="nv-alert__title">{title}</p>
      {children != null && <span>{children}</span>}
    </div>
  );
}
