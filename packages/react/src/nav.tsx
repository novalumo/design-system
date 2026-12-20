'use client';

import {
  useEffect,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type DetailsHTMLAttributes,
  type HTMLAttributes,
  type LiHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import {
  bindDropdown,
  cx,
  dotClass,
  type DotTone,
  footerClass,
  footerTheme,
  navbarClass,
  socialLabels,
  socialPaths,
  type FooterTone,
  type FooterVariant,
  type NavbarVariant,
  type SocialNetwork,
  nextTabIndex,
  paginationItems,
  paginationSteps,
  stepAttrs,
  stepState,
} from '@novalumo/ui-core';
import { Arrow, Icon } from './icon.tsx';
import { useMessages } from './locale.tsx';

export type NavbarProps = HTMLAttributes<HTMLElement> & {
  /** Name of the nav (aria-label). Defaults to “Main” */
  label?: string;
  /** floating (a floating pill, the default), bar (a full-width band), plain (no surface) or corporate (a taller full-width band with underlined links) */
  variant?: NavbarVariant;
  /** Centre the links */
  center?: boolean;
  /** Frosted glass (defaults by variant) */
  glass?: boolean;
};

/** Navbar */
export function Navbar({ label, variant = 'floating', center = false, glass, className, ...rest }: NavbarProps) {
  const t = useMessages();
  label ??= t.main;
  return <nav aria-label={label} className={cx(navbarClass({ variant, center, glass }), className)} {...rest} />;
}

/** Logo and site name at the left of the navbar */
export function NavbarBrand({ className, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={cx('nv-navbar__brand', className)} {...rest} />;
}

/** Buttons at the right of the navbar */
export function NavbarActions({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('nv-navbar__actions', className)} {...rest} />;
}

export type NavbarDropdownProps = Omit<DetailsHTMLAttributes<HTMLDetailsElement>, 'children'> & {
  label: ReactNode;
  /** Make it a mega menu across the navbar */
  mega?: boolean;
  /** Contents (LinkGroups) */
  children?: ReactNode;
};

/** Navbar dropdown (placed inside NavbarLinks). Opens with <details>; an outside click or Esc closes it */
export function NavbarDropdown({ label, mega = false, className, children, ...rest }: NavbarDropdownProps) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => (ref.current ? bindDropdown(ref.current) : undefined), []);
  return (
    <li className="nv-navbar__item">
      <details ref={ref} className={cx('nv-dropdown', mega && 'nv-dropdown--mega', className)} {...rest}>
        <summary className="nv-navbar__link">
          {label}
          <Icon name="chevron" />
        </summary>
        <div className="nv-dropdown__panel nv-glass">{children}</div>
      </details>
    </li>
  );
}

export type LinkGroupProps = HTMLAttributes<HTMLDivElement> & { title?: ReactNode };

/** Link group (a heading plus LinkGroupItems) */
export function LinkGroup({ title, className, children, ...rest }: LinkGroupProps) {
  return (
    <div className={cx('nv-linkgroup', className)} {...rest}>
      {title != null && <p className="nv-linkgroup__title">{title}</p>}
      <ul className="nv-linkgroup__list">{children}</ul>
    </div>
  );
}

export type LinkGroupItemProps = AnchorHTMLAttributes<HTMLAnchorElement> & { current?: boolean; description?: ReactNode };

/** One LinkGroup row. description is small text underneath */
export function LinkGroupItem({ current, description, className, children, ...rest }: LinkGroupItemProps) {
  return (
    <li>
      <a className={cx('nv-linkgroup__link', className)} aria-current={current ? 'page' : undefined} {...rest}>
        <span>{children}</span>
        {description != null && <span className="nv-linkgroup__desc">{description}</span>}
      </a>
    </li>
  );
}

export type SocialLinksProps = HTMLAttributes<HTMLUListElement> & { label?: string };

/** A row of social icons */
export function SocialLinks({ label, className, ...rest }: SocialLinksProps) {
  const t = useMessages();
  label ??= t.social;
  return <ul aria-label={label} className={cx('nv-social', className)} {...rest} />;
}

export type SocialLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> & { network: SocialNetwork; label?: string };

/** Social icon link. Without label, the service name is announced */
export function SocialLink({ network, label, className, ...rest }: SocialLinkProps) {
  return (
    <li>
      <a className={cx('nv-social__link', className)} aria-label={label ?? socialLabels[network]} {...rest}>
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d={socialPaths[network]} fill="currentColor" />
        </svg>
      </a>
    </li>
  );
}

export type FooterProps = HTMLAttributes<HTMLElement> & {
  /** columns (brand plus columns, the default), simple (one row), centered or corporate (a full-bleed band aligned to the page width) */
  variant?: FooterVariant;
  /** '' (a thin line on top), muted (a pale surface) or ink (a dark surface) */
  tone?: FooterTone;
  /** Bottom row (copyright and so on) */
  bottom?: ReactNode;
};

/** Footer. Holds FooterBrand and FooterNav */
export function Footer({ variant = 'columns', tone = '', bottom, className, children, ...rest }: FooterProps) {
  return (
    <footer className={cx(footerClass(variant, tone), className)} data-theme={footerTheme(tone)} {...rest}>
      {children}
      {bottom != null && <div className="nv-footer__bottom">{bottom}</div>}
    </footer>
  );
}

/** The footer's logo, description and social links */
export function FooterBrand({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('nv-footer__brand', className)} {...rest} />;
}

export type FooterNavProps = HTMLAttributes<HTMLElement> & { label?: string };

/** The footer's link columns (LinkGroups) */
export function FooterNav({ label, className, ...rest }: FooterNavProps) {
  const t = useMessages();
  label ??= t.footer;
  return <nav aria-label={label} className={cx('nv-footer__nav', className)} {...rest} />;
}

export function NavbarLinks({ className, ...rest }: HTMLAttributes<HTMLUListElement>) {
  return <ul className={cx('nv-navbar__links', className)} {...rest} />;
}

export type NavbarLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { current?: boolean };

export function NavbarLink({ current, className, ...rest }: NavbarLinkProps) {
  return (
    <li>
      <a className={cx('nv-navbar__link', className)} aria-current={current ? 'page' : undefined} {...rest} />
    </li>
  );
}

export type TabItem = { value: string; label: ReactNode; disabled?: boolean; controls?: string };
export type TabsProps = Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> & {
  items: TabItem[];
  /** Name of the tab list */
  label: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};

/** Tabs (segment). Chosen by click and the left, right, Home and End keys */
export function Tabs({ items, label, value, defaultValue, onValueChange, className, ...rest }: TabsProps) {
  const [inner, setInner] = useState(defaultValue ?? items[0]?.value);
  const current = value ?? inner;
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const select = (i: number) => {
    const item = items[i];
    if (!item || item.disabled) return;
    if (value === undefined) setInner(item.value);
    onValueChange?.(item.value);
    refs.current[i]?.focus();
  };
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const next = nextTabIndex(e.key, i, items.length);
    if (next === null) return;
    e.preventDefault();
    select(next);
  };
  return (
    <div role="tablist" aria-label={label} className={cx('nv-tabs', className)} {...rest}>
      {items.map((item, i) => {
        const selected = item.value === current;
        return (
          <button
            key={item.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            className="nv-tab"
            aria-selected={selected}
            aria-controls={item.controls}
            tabIndex={selected ? 0 : -1}
            disabled={item.disabled}
            onClick={() => select(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export type BreadcrumbItem = { label: ReactNode; href?: string };
export type BreadcrumbProps = HTMLAttributes<HTMLElement> & { items: BreadcrumbItem[]; label?: string };

/** Breadcrumbs. The last item is the current page */
export function Breadcrumb({ items, label, className, ...rest }: BreadcrumbProps) {
  const t = useMessages();
  label ??= t.breadcrumb;
  return (
    <nav aria-label={label} className={className} {...rest}>
      <ol className="nv-breadcrumb">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i} aria-current={last ? 'page' : undefined}>
              {item.href && !last ? (
                <a className="nv-link" href={item.href}>
                  {item.label}
                </a>
              ) : (
                item.label
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export type PaginationProps = HTMLAttributes<HTMLElement> & {
  current: number;
  total: number;
  /** Builds the link target from a page number */
  href: (page: number) => string;
  label?: string;
  /** The “Page n” label for screen readers */
  pageLabel?: (page: number) => string;
  /** Shows round previous and next arrows at both ends, faded and disabled on the first and last pages */
  prevNext?: boolean;
  prevLabel?: string;
  nextLabel?: string;
};

function PaginationStep({
  kind,
  page,
  href,
  label,
}: {
  kind: 'prev' | 'next';
  page: number | null;
  href: (page: number) => string;
  label: string;
}) {
  const cls = `nv-pagination__${kind}`;
  return page ? (
    <li>
      <a className={cls} href={href(page)} rel={kind} aria-label={label}>
        <Icon name="arrow" />
      </a>
    </li>
  ) : (
    <li aria-hidden="true">
      <span className={cls}>
        <Icon name="arrow" />
      </span>
    </li>
  );
}

/** Pagination, with gaps collapsed into “…” */
export function Pagination({
  current,
  total,
  href,
  label,
  pageLabel,
  prevNext = false,
  prevLabel,
  nextLabel,
  className,
  ...rest
}: PaginationProps) {
  const t = useMessages();
  label ??= t.pagination;
  prevLabel ??= t.prevPage;
  nextLabel ??= t.nextPage;
  pageLabel ??= t.page;
  const steps = paginationSteps(current, total);
  return (
    <nav aria-label={label} className={className} {...rest}>
      <ol className="nv-pagination">
        {prevNext && <PaginationStep kind="prev" page={steps.prev} href={href} label={prevLabel} />}
        {paginationItems(current, total).map((item) =>
          item.type === 'gap' ? (
            <li key={item.key}>
              <span aria-hidden="true">…</span>
            </li>
          ) : (
            <li key={item.page}>
              <a href={href(item.page)} aria-current={item.current ? 'page' : undefined} aria-label={pageLabel(item.page)}>
                {item.page}
              </a>
            </li>
          ),
        )}
        {prevNext && <PaginationStep kind="next" page={steps.next} href={href} label={nextLabel} />}
      </ol>
    </nav>
  );
}

export type StepItem = { title: ReactNode; description?: ReactNode };
export type StepsProps = HTMLAttributes<HTMLOListElement> & { items: StepItem[]; /** The current step (from 1) */ current: number };

/** Steps. Done steps are filled with ink, the current one with the gradient */
export function Steps({ items, current, className, ...rest }: StepsProps) {
  return (
    <ol className={cx('nv-steps', className)} {...rest}>
      {items.map((item, i) => (
        <li key={i} {...stepAttrs(stepState(i, current))}>
          <span>
            <strong>{item.title}</strong>
            {item.description != null && (
              <>
                <br />
                {item.description}
              </>
            )}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** List */
export function List({ className, ...rest }: HTMLAttributes<HTMLUListElement>) {
  return <ul className={cx('nv-list', className)} {...rest} />;
}

export type ListItemProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'title'> & {
  href: string;
  title: ReactNode;
  /** Date or tags shown on top */
  meta?: ReactNode;
};

/** A list row (the whole row is a link, with a round arrow on the right) */
export function ListItem({ title, meta, className, ...rest }: ListItemProps) {
  return (
    <li>
      <a className={cx('nv-list__row', className)} {...rest}>
        {meta != null && <span className="nv-meta">{meta}</span>}
        <span className="nv-list__title">{title}</span>
        <Arrow />
      </a>
    </li>
  );
}

/** Timeline. Holds TimelineItems */
export function Timeline({ className, ...rest }: HTMLAttributes<HTMLOListElement>) {
  return <ol className={cx('nv-timeline', className)} {...rest} />;
}

export type TimelineItemProps = Omit<LiHTMLAttributes<HTMLLIElement>, 'title'> & {
  title: ReactNode;
  /** Displayed date (for example 2026.12.19) */
  time?: ReactNode;
  /** datetime of the time element (for example 2026-12-19) */
  dateTime?: string;
  /** Dot colour */
  tone?: DotTone;
};

/** One timeline entry: a dot, date, heading and body (children) joined by a vertical line */
export function TimelineItem({ title, time, dateTime, tone = '', className, children, ...rest }: TimelineItemProps) {
  return (
    <li className={cx('nv-timeline__item', className)} {...rest}>
      <span className={dotClass(tone)} aria-hidden="true" />
      {time != null && (
        <time className="nv-meta" dateTime={dateTime}>
          {time}
        </time>
      )}
      <p className="nv-timeline__title">{title}</p>
      <div className="nv-timeline__body">{children}</div>
    </li>
  );
}

export type AccordionProps = Omit<HTMLAttributes<HTMLDetailsElement>, 'title'> & { summary: ReactNode; open?: boolean };

/** Disclosure. Works with just <details> and <summary> */
export function Accordion({ summary, className, children, ...rest }: AccordionProps) {
  return (
    <details className={cx('nv-accordion', className)} {...rest}>
      <summary>{summary}</summary>
      <div>{children}</div>
    </details>
  );
}
