'use client';

import type { HTMLAttributes, ReactNode } from 'react';
import { cx, type IconName } from '@novalumo/ui-core';
import { Icon } from './icon.tsx';
import { useMessages } from './locale.tsx';

/** Item list: rows of things a person keeps (bookmarks, files). For links to pages, use List */
export function ItemList({ className, ...rest }: HTMLAttributes<HTMLUListElement>) {
  return <ul className={cx('nv-items', className)} {...rest} />;
}

export type TableProps = HTMLAttributes<HTMLDivElement> & { label: string };

/** Data table. label names the scrolling region; children are the table's rows (thead, tbody). Put nv-table__num on number cells */
export function Table({ label, className, children, ...rest }: TableProps) {
  // A focusable region lets the keyboard scroll a table wider than the screen (WCAG 2.1.1)
  return (
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
    <div className={cx('nv-table', className)} role="region" aria-label={label} tabIndex={0} {...rest}>
      <table>{children}</table>
    </div>
  );
}

export type ItemProps = Omit<HTMLAttributes<HTMLLIElement>, 'title'> & {
  title: string;
  /** Makes the whole row open this link (the actions stay pressable) */
  href?: string;
  /** Source, date and so on, under the title */
  meta?: ReactNode;
  /** A thumbnail or icon on the left (an <img> or <Icon>) */
  media?: ReactNode;
  /** Buttons on the right (icon-only Buttons, a drag handle) */
  actions?: ReactNode;
};

/** One row of an ItemList. children go under the title and meta (tags and so on) */
export function Item({ title, href, meta, media, actions, className, children, ...rest }: ItemProps) {
  return (
    <li className={cx('nv-item', className)} {...rest}>
      {media != null && <span className="nv-item__media">{media}</span>}
      <div className="nv-item__body">
        <p className="nv-item__title">
          {href != null ? (
            <a className="nv-item__link" href={href}>
              {title}
            </a>
          ) : (
            title
          )}
        </p>
        {meta != null && <p className="nv-meta">{meta}</p>}
        {children}
      </div>
      {actions != null && <div className="nv-item__actions">{actions}</div>}
    </li>
  );
}

export type EmptyProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  /** One line on why it is empty */
  title: string;
  icon?: IconName;
};

/** Empty state: an icon, why it is empty, and what to do next (children: a sentence and a Button) */
export function Empty({ title, icon, className, children, ...rest }: EmptyProps) {
  return (
    <div className={cx('nv-empty', className)} {...rest}>
      {icon && (
        <span className="nv-empty__icon">
          <Icon name={icon} />
        </span>
      )}
      <p className="nv-empty__title">{title}</p>
      <div className="nv-empty__body">{children}</div>
    </div>
  );
}

export type SidebarProps = HTMLAttributes<HTMLElement> & {
  /** Name of the navigation landmark */
  label?: string;
};

/** App sidebar: the main navigation column of an app on wide screens (on phones, use IconNav variant="bottom") */
export function Sidebar({ label, className, ...rest }: SidebarProps) {
  const t = useMessages();
  return <nav className={cx('nv-sidebar', className)} aria-label={label ?? t.main} {...rest} />;
}

/** The app's logo and name at the top of the sidebar */
export function SidebarBrand({ className, ...rest }: HTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return <a className={cx('nv-sidebar__brand', className)} {...rest} />;
}

export type SidebarSectionProps = HTMLAttributes<HTMLDivElement> & {
  /** Small heading above the links */
  label?: string;
};

/** A group of SidebarLinks */
export function SidebarSection({ label, className, children, ...rest }: SidebarSectionProps) {
  return (
    <div className={cx('nv-sidebar__section', className)} {...rest}>
      {label != null && <p className="nv-sidebar__label">{label}</p>}
      <ul className="nv-sidebar__links">{children}</ul>
    </div>
  );
}

export type SidebarLinkProps = HTMLAttributes<HTMLAnchorElement> & {
  href: string;
  icon?: IconName;
  /** The current page (aria-current="page") */
  current?: boolean;
};

export function SidebarLink({ icon, current, className, children, ...rest }: SidebarLinkProps) {
  return (
    <li>
      <a className={cx('nv-sidebar__link', className)} aria-current={current ? 'page' : undefined} {...rest}>
        {icon && <Icon name={icon} />}
        {children}
      </a>
    </li>
  );
}

/** Pinned to the bottom of the sidebar (the account menu and so on) */
export function SidebarFooter({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('nv-sidebar__footer', className)} {...rest} />;
}
