import type { HTMLAttributes, ReactNode } from 'react';
import { cx, dotClass, type DotTone } from '@novalumo/ui-core';

export type PageHeaderProps = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  title: ReactNode;
  /** 見出しの上のラベル（点＋ことば） */
  eyebrow?: ReactNode;
  /** ラベルの点の色 */
  tone?: DotTone;
  /** 見出しの下の補足文 */
  lead?: ReactNode;
};

/** ページの見出し: ラベル・h1・補足文。children は補足のあと（検索欄など） */
export function PageHeader({ title, eyebrow, tone = 'mint', lead, className, children, ...rest }: PageHeaderProps) {
  return (
    <header className={cx('nv-page-header', className)} {...rest}>
      {eyebrow != null && (
        <span className="nv-tag">
          <span className={dotClass(tone)} aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h1 className="nv-heading nv-page-header__title">{title}</h1>
      {lead != null && <p className="nv-page-header__lead">{lead}</p>}
      {children}
    </header>
  );
}

export type SectionHeaderProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  title: ReactNode;
  /** 見出しの段。既定は 2 */
  level?: 2 | 3;
  /** 見出しの下の補足文 */
  lead?: ReactNode;
};

/** セクションの見出し: 見出し・補足文。children は右に寄せる操作（「すべて見る」の Button など） */
export function SectionHeader({ title, level = 2, lead, className, children, ...rest }: SectionHeaderProps) {
  const H = level === 3 ? 'h3' : 'h2';
  return (
    <div className={cx('nv-section-header', className)} {...rest}>
      <div className="nv-section-header__text">
        <H className="nv-heading nv-section-header__title">{title}</H>
        {lead != null && <p className="nv-section-header__lead">{lead}</p>}
      </div>
      {children}
    </div>
  );
}

/** 項目と内容の一覧（会社概要・募集要項など）。中は DescriptionItem。置いた場所が広ければ横に並ぶ */
export function DescriptionList({ className, ...rest }: HTMLAttributes<HTMLDListElement>) {
  return <dl className={cx('nv-dl', className)} {...rest} />;
}

export type DescriptionItemProps = HTMLAttributes<HTMLDivElement> & { term: ReactNode };

/** 一覧の 1 行。term が項目、children が内容 */
export function DescriptionItem({ term, className, children, ...rest }: DescriptionItemProps) {
  return (
    <div className={cx('nv-dl__row', className)} {...rest}>
      <dt className="nv-dl__term">{term}</dt>
      <dd className="nv-dl__desc">{children}</dd>
    </div>
  );
}
