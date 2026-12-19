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
  /** 外側の要素。既定は <article> */
  as?: 'article' | 'section' | 'div' | 'li';
  /** 右下に丸い矢印を出す（カード全体をリンクにするとき） */
  arrow?: boolean | ArrowVariant;
};

/** 色面のカード。区切りは色で付け、枠と影は付けない */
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
  /** 見出しのレベル。既定は 3 */
  level?: 2 | 3 | 4;
  /** 渡すとカード全体がこのリンクになる */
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

/** 日付・タグなどの小さな情報の並び */
export function Meta(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const rest = omit(props, 'class');
  return <div class={cx('nv-meta', props.class as string)} {...rest} />;
}

export type NoticeProps = JSX.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  tone?: DotTone;
  /** 右端のリンクの文言 */
  more?: JSX.Element;
};

/** お知らせの帯。1 行で「点・ことば・リンク」 */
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
  title: JSX.Element;
};

/** アラート: 操作の結果や注意。種類は色・アイコン・見出しで伝える */
export function Alert(props: AlertProps) {
  const rest = omit(props, 'variant', 'title', 'role', 'class', 'children');
  const variant = () => props.variant ?? 'info';
  return (
    <div class={cx(alertClass(variant()), props.class as string)} role={props.role ?? alertRole(variant())} {...rest}>
      <Icon name={alertIcon[variant()]} />
      <p class="nv-alert__title">{props.title}</p>
      {props.children != null && <span>{props.children}</span>}
    </div>
  );
}
