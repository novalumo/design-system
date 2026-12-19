import { Dynamic, type JSX } from '@solidjs/web';
import { omit } from 'solid-js';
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

export type HeroProps = Omit<JSX.HTMLAttributes<HTMLElement>, 'title'> & {
  /** 見出し。一部を強めるときは <span class="nv-gradient-mark"> を混ぜて渡す */
  title: JSX.Element;
  /** 見出しの上のラベル（点＋ことば） */
  eyebrow?: JSX.Element;
  /** ラベルの点の色 */
  tone?: DotTone;
  /** 見出しの下の補足文 */
  lead?: JSX.Element;
  align?: HeroAlign;
  /** まるとドットの飾りを付ける */
  decor?: boolean;
};

/** ヒーロー: ラベル・h1・補足文。children はそのあとに横に並ぶボタン */
export function Hero(props: HeroProps) {
  const rest = omit(props, 'title', 'eyebrow', 'tone', 'lead', 'align', 'decor', 'class', 'children');
  return (
    <section class={cx(heroClass({ align: props.align, decor: props.decor }), props.class as string)} {...rest}>
      <div class="nv-hero__text">
        {props.eyebrow != null && (
          <span class="nv-tag">
            <span class={dotClass(props.tone ?? 'mint')} aria-hidden="true" />
            {props.eyebrow}
          </span>
        )}
        <h1 class="nv-heading nv-hero__title">{props.title}</h1>
        {props.lead != null && <p class="nv-hero__lead">{props.lead}</p>}
      </div>
      {props.children}
    </section>
  );
}

export type CtaProps = Omit<JSX.HTMLAttributes<HTMLElement>, 'title'> & {
  title: JSX.Element;
  /** 見出しの下の補足文 */
  lead?: JSX.Element;
  /** 見出しの段。既定は 2 */
  level?: 2 | 3;
  /** 帯の地。省くとブランドのグラデーション */
  tone?: CtaTone;
};

/** CTA の帯: 見出し・補足文。children は右（狭い幅では下）に置くボタン */
export function Cta(props: CtaProps) {
  const rest = omit(props, 'title', 'lead', 'level', 'tone', 'class', 'children');
  return (
    <section class={cx(ctaClass(props.tone ?? ''), props.class as string)} {...rest}>
      <div class="nv-cta__text">
        <Dynamic component={props.level === 3 ? 'h3' : 'h2'} class="nv-heading nv-cta__title">
          {props.title}
        </Dynamic>
        {props.lead != null && <p class="nv-cta__lead">{props.lead}</p>}
      </div>
      {props.children}
    </section>
  );
}

export type FeatureProps = Omit<JSX.HTMLAttributes<HTMLDivElement>, 'title'> & {
  title: JSX.Element;
  icon?: IconName;
  /** アイコンの代わりに置く要素 */
  iconNode?: JSX.Element;
  /** アイコンの丸の色。省くとブランドのグラデーション */
  tone?: FeatureTone;
  /** 見出しの段。既定は 3 */
  level?: 2 | 3 | 4;
};

/** 特長: 丸いアイコン・見出し・説明（children） */
export function Feature(props: FeatureProps) {
  const rest = omit(props, 'title', 'icon', 'iconNode', 'tone', 'level', 'class', 'children');
  return (
    <div class={cx('nv-feature', props.class as string)} {...rest}>
      <span class={featureIconClass(props.tone ?? '')}>{props.iconNode ?? <Icon name={props.icon ?? 'check'} />}</span>
      <Dynamic component={props.level === 2 ? 'h2' : props.level === 4 ? 'h4' : 'h3'} class="nv-heading nv-feature__title">
        {props.title}
      </Dynamic>
      <div class="nv-feature__text">{props.children}</div>
    </div>
  );
}

/** 特長を並べる。置いた場所の幅に合わせて列の数が変わる */
export function FeatureGrid(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const rest = omit(props, 'class');
  return <div class={cx('nv-feature-grid', props.class as string)} {...rest} />;
}

/** フォーム: 中に入力欄を縦に積む。FormRow で横に並べ、FormActions に送信ボタンを置く */
export function Form(props: JSX.FormHTMLAttributes<HTMLFormElement>) {
  const rest = omit(props, 'class');
  return <form class={cx('nv-form', props.class as string)} {...rest} />;
}

/** フォームの 1 行に入力欄を横に並べる（置いた場所が 32rem 以上のとき） */
export function FormRow(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const rest = omit(props, 'class');
  return <div class={cx('nv-form__row', props.class as string)} {...rest} />;
}

/** フォームの送信ボタンなど */
export function FormActions(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const rest = omit(props, 'class');
  return <div class={cx('nv-form__actions', props.class as string)} {...rest} />;
}
