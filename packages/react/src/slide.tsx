import type { HTMLAttributes, ReactNode } from 'react';
import {
  cx,
  slideClass,
  slideColumnsClass,
  slideLevel,
  slidePageText,
  type SlideColumnsRatio,
  type SlideLayout,
  type SlideTone,
} from '@novalumo/ui-core';
import { useMessages } from './locale.tsx';

export type SlideProps = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  /** Title. To emphasise part of it, include a <span className="nv-gradient-mark"> */
  title?: ReactNode;
  /** Label above the title (a dot plus words) */
  eyebrow?: ReactNode;
  /** Lead text under the title */
  lead?: ReactNode;
  /** Arrangement. Defaults to content (title over the body) */
  layout?: SlideLayout;
  /** Background. Defaults to canvas */
  tone?: SlideTone;
  /** Adds the circle-and-dot decoration */
  decor?: boolean;
  /** Title level. Defaults to 1 on the cover and 2 elsewhere */
  level?: 1 | 2 | 3;
};

/** Slide: a 16:9 frame with a label, title and lead, then the body (children) */
export function Slide({
  title,
  eyebrow,
  lead,
  layout = 'content',
  tone = '',
  decor = false,
  level,
  className,
  children,
  ...rest
}: SlideProps) {
  const H = `h${level ?? slideLevel(layout)}` as 'h1' | 'h2' | 'h3';
  return (
    <section className={cx(slideClass({ layout, tone, decor }), className)} {...rest}>
      {(title != null || eyebrow != null || lead != null) && (
        <header className="nv-slide__head">
          {eyebrow != null && (
            <span className="nv-tag">
              <span className="nv-dot nv-dot--mint" aria-hidden="true" />
              {eyebrow}
            </span>
          )}
          {title != null && <H className="nv-heading nv-slide__title">{title}</H>}
          {lead != null && <p className="nv-slide__lead">{lead}</p>}
        </header>
      )}
      <div className="nv-slide__body">{children}</div>
    </section>
  );
}

export type SlideColumnsProps = HTMLAttributes<HTMLDivElement> & {
  /** Widths of the two columns. Defaults to 1:1 */
  ratio?: SlideColumnsRatio;
};

/** Two columns on a slide. Each child is a column */
export function SlideColumns({ ratio = '1:1', className, ...rest }: SlideColumnsProps) {
  return <div className={cx(slideColumnsClass(ratio), className)} {...rest} />;
}

export type SlideFooterProps = HTMLAttributes<HTMLElement> & {
  /** The deck's name */
  label?: ReactNode;
  /** Current slide number */
  page?: number;
  /** Number of slides */
  total?: number;
  /** What screen readers hear for the number. Defaults to “Slide 3 of 12” */
  pageLabel?: (page: number, total?: number) => string;
};

/** Slide footer: children (a logo and so on), the deck's name and the slide number along the bottom edge */
export function SlideFooter({ label, page, total, pageLabel, className, children, ...rest }: SlideFooterProps) {
  const t = useMessages();
  return (
    <footer className={cx('nv-slide__footer', className)} {...rest}>
      {children}
      {label != null && <span>{label}</span>}
      {page != null && (
        <span className="nv-slide__page">
          <span aria-hidden="true">{slidePageText(page, total)}</span>
          <span className="nv-visually-hidden">{(pageLabel ?? t.slide)(page, total)}</span>
        </span>
      )}
    </footer>
  );
}
