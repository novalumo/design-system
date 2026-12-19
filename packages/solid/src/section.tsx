import { Dynamic, type JSX } from '@solidjs/web';
import { omit } from 'solid-js';
import { cx, dotClass, type DotTone } from '@novalumo/ui-core';

export type PageHeaderProps = Omit<JSX.HTMLAttributes<HTMLElement>, 'title'> & {
  title: JSX.Element;
  /** 見出しの上のラベル（点＋ことば） */
  eyebrow?: JSX.Element;
  /** ラベルの点の色 */
  tone?: DotTone;
  /** 見出しの下の補足文 */
  lead?: JSX.Element;
};

/** ページの見出し: ラベル・h1・補足文。children は補足のあと（検索欄など） */
export function PageHeader(props: PageHeaderProps) {
  const rest = omit(props, 'title', 'eyebrow', 'tone', 'lead', 'class', 'children');
  return (
    <header class={cx('nv-page-header', props.class as string)} {...rest}>
      {props.eyebrow != null && (
        <span class="nv-tag">
          <span class={dotClass(props.tone ?? 'mint')} aria-hidden="true" />
          {props.eyebrow}
        </span>
      )}
      <h1 class="nv-heading nv-page-header__title">{props.title}</h1>
      {props.lead != null && <p class="nv-page-header__lead">{props.lead}</p>}
      {props.children}
    </header>
  );
}

export type SectionHeaderProps = Omit<JSX.HTMLAttributes<HTMLDivElement>, 'title'> & {
  title: JSX.Element;
  /** 見出しの段。既定は 2 */
  level?: 2 | 3;
  /** 見出しの下の補足文 */
  lead?: JSX.Element;
};

/** セクションの見出し: 見出し・補足文。children は右に寄せる操作（「すべて見る」の Button など） */
export function SectionHeader(props: SectionHeaderProps) {
  const rest = omit(props, 'title', 'level', 'lead', 'class', 'children');
  return (
    <div class={cx('nv-section-header', props.class as string)} {...rest}>
      <div class="nv-section-header__text">
        <Dynamic component={props.level === 3 ? 'h3' : 'h2'} class="nv-heading nv-section-header__title">
          {props.title}
        </Dynamic>
        {props.lead != null && <p class="nv-section-header__lead">{props.lead}</p>}
      </div>
      {props.children}
    </div>
  );
}

/** 項目と内容の一覧（会社概要・募集要項など）。中は DescriptionItem。置いた場所が広ければ横に並ぶ */
export function DescriptionList(props: JSX.HTMLAttributes<HTMLDListElement>) {
  const rest = omit(props, 'class');
  return <dl class={cx('nv-dl', props.class as string)} {...rest} />;
}

export type DescriptionItemProps = JSX.HTMLAttributes<HTMLDivElement> & { term: JSX.Element };

/** 一覧の 1 行。term が項目、children が内容 */
export function DescriptionItem(props: DescriptionItemProps) {
  const rest = omit(props, 'term', 'class', 'children');
  return (
    <div class={cx('nv-dl__row', props.class as string)} {...rest}>
      <dt class="nv-dl__term">{props.term}</dt>
      <dd class="nv-dl__desc">{props.children}</dd>
    </div>
  );
}
