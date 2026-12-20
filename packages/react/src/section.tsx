'use client';

import type { HTMLAttributes, ReactNode } from 'react';
import { cx, dotClass, type DotTone } from '@novalumo/ui-core';

export type PageHeaderProps = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  title: ReactNode;
  /** Label above the heading (a dot plus words) */
  eyebrow?: ReactNode;
  /** Colour of the label's dot */
  tone?: DotTone;
  /** Lead text under the heading */
  lead?: ReactNode;
};

/** Page header: label, h1 and lead. children follow the lead (a search field and so on) */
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
  /** Heading level. Defaults to 2 */
  level?: 2 | 3;
  /** Lead text under the heading */
  lead?: ReactNode;
  /** Label above the heading (a dot plus words) */
  eyebrow?: ReactNode;
  /** Colour of the label's dot */
  tone?: DotTone;
};

/** Section header: label, heading and lead. children are actions on the right (a “See all” Button and so on) */
export function SectionHeader({ title, level = 2, lead, eyebrow, tone = 'mint', className, children, ...rest }: SectionHeaderProps) {
  const H = level === 3 ? 'h3' : 'h2';
  return (
    <div className={cx('nv-section-header', className)} {...rest}>
      <div className="nv-section-header__text">
        {eyebrow != null && (
          <span className="nv-tag">
            <span className={dotClass(tone)} aria-hidden="true" />
            {eyebrow}
          </span>
        )}
        <H className="nv-heading nv-section-header__title">{title}</H>
        {lead != null && <p className="nv-section-header__lead">{lead}</p>}
      </div>
      {children}
    </div>
  );
}

/** Description list (company profiles, job postings and so on). Holds DescriptionItems, side by side in a wide container */
export function DescriptionList({ className, ...rest }: HTMLAttributes<HTMLDListElement>) {
  return <dl className={cx('nv-dl', className)} {...rest} />;
}

export type DescriptionItemProps = HTMLAttributes<HTMLDivElement> & { term: ReactNode };

/** One row: term is the term, children the description */
export function DescriptionItem({ term, className, children, ...rest }: DescriptionItemProps) {
  return (
    <div className={cx('nv-dl__row', className)} {...rest}>
      <dt className="nv-dl__term">{term}</dt>
      <dd className="nv-dl__desc">{children}</dd>
    </div>
  );
}
