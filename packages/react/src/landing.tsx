import type { FormHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import {
  ctaClass,
  cx,
  dotClass,
  featureIconClass,
  heroClass,
  type CtaTone,
  type DotTone,
  type FeatureTone,
  type HeroAlign,
  type IconName,
} from '@novalumo/ui-core';
import { Icon } from './icon.tsx';

export type HeroProps = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  /** 見出し。一部を強めるときは <span className="nv-gradient-mark"> を混ぜて渡す */
  title: ReactNode;
  /** 見出しの上のラベル（点＋ことば） */
  eyebrow?: ReactNode;
  /** ラベルの点の色 */
  tone?: DotTone;
  /** 見出しの下の補足文 */
  lead?: ReactNode;
  align?: HeroAlign;
  /** まるとドットの飾りを付ける */
  decor?: boolean;
};

/** ヒーロー: ラベル・h1・補足文。children はそのあとに横に並ぶボタン */
export function Hero({ title, eyebrow, tone = 'mint', lead, align = 'start', decor = false, className, children, ...rest }: HeroProps) {
  return (
    <section className={cx(heroClass({ align, decor }), className)} {...rest}>
      <div className="nv-hero__text">
        {eyebrow != null && (
          <span className="nv-tag">
            <span className={dotClass(tone)} aria-hidden="true" />
            {eyebrow}
          </span>
        )}
        <h1 className="nv-heading nv-hero__title">{title}</h1>
        {lead != null && <p className="nv-hero__lead">{lead}</p>}
      </div>
      {children}
    </section>
  );
}

export type CtaProps = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  title: ReactNode;
  /** 見出しの下の補足文 */
  lead?: ReactNode;
  /** 見出しの段。既定は 2 */
  level?: 2 | 3;
  /** 帯の地。省くとブランドのグラデーション */
  tone?: CtaTone;
};

/** CTA の帯: 見出し・補足文。children は右（狭い幅では下）に置くボタン */
export function Cta({ title, lead, level = 2, tone = '', className, children, ...rest }: CtaProps) {
  const H = level === 3 ? 'h3' : 'h2';
  return (
    <section className={cx(ctaClass(tone), className)} {...rest}>
      <div className="nv-cta__text">
        <H className="nv-heading nv-cta__title">{title}</H>
        {lead != null && <p className="nv-cta__lead">{lead}</p>}
      </div>
      {children}
    </section>
  );
}

export type FeatureProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  title: ReactNode;
  icon?: IconName;
  /** アイコンの代わりに置く要素 */
  iconNode?: ReactNode;
  /** アイコンの丸の色。省くとブランドのグラデーション */
  tone?: FeatureTone;
  /** 見出しの段。既定は 3 */
  level?: 2 | 3 | 4;
};

/** 特長: 丸いアイコン・見出し・説明（children） */
export function Feature({ title, icon = 'check', iconNode, tone = '', level = 3, className, children, ...rest }: FeatureProps) {
  const H = level === 2 ? 'h2' : level === 4 ? 'h4' : 'h3';
  return (
    <div className={cx('nv-feature', className)} {...rest}>
      <span className={featureIconClass(tone)}>{iconNode ?? <Icon name={icon} />}</span>
      <H className="nv-heading nv-feature__title">{title}</H>
      <div className="nv-feature__text">{children}</div>
    </div>
  );
}

/** 特長を並べる。置いた場所の幅に合わせて列の数が変わる */
export function FeatureGrid({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('nv-feature-grid', className)} {...rest} />;
}

/** フォーム: 中に入力欄を縦に積む。FormRow で横に並べ、FormActions に送信ボタンを置く */
export function Form({ className, ...rest }: FormHTMLAttributes<HTMLFormElement>) {
  return <form className={cx('nv-form', className)} {...rest} />;
}

/** フォームの 1 行に入力欄を横に並べる（置いた場所が 32rem 以上のとき） */
export function FormRow({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('nv-form__row', className)} {...rest} />;
}

/** フォームの送信ボタンなど */
export function FormActions({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('nv-form__actions', className)} {...rest} />;
}
