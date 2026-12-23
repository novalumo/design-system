'use client';

import type { HTMLAttributes, ReactNode } from 'react';
import { cx, itemClass, itemListClass, sidebarClass, type IconName, type ItemListVariant } from '@novalumo/ui-core';
import { Icon } from './icon.tsx';
import { useMessages } from './locale.tsx';

export type ItemListProps = HTMLAttributes<HTMLElement> & {
  /** rows (the default) or cards, each row on its own surface */
  variant?: ItemListVariant;
  /** Numbers the rows (<ol>), for a ranking */
  ordered?: boolean;
};

/** Item list: rows of things a person keeps (bookmarks, files), does (tasks) or ranks. For links to pages, use List */
export function ItemList({ variant, ordered = false, className, ...rest }: ItemListProps) {
  const Tag = ordered ? 'ol' : 'ul';
  return <Tag className={cx(itemListClass({ variant, ordered }), className)} {...rest} />;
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
  /** Makes the whole row a button */
  onPress?: () => void;
  /** With onPress, the row can't be pressed */
  disabled?: boolean;
  /** Finished: a check takes the place of media */
  done?: boolean;
  /** Text after the title that tells screen readers it is finished */
  doneLabel?: string;
  /** The reader's own row, or the one being shown (aria-current) */
  current?: boolean;
  /** The figure on the right (points, a count) */
  value?: ReactNode;
  /** Source, date and so on, under the title */
  meta?: ReactNode;
  /** A thumbnail or icon on the left (an <img> or <Icon>) */
  media?: ReactNode;
  /** Buttons on the right (icon-only Buttons, a drag handle) */
  actions?: ReactNode;
};

/** One row of an ItemList. children go under the title and meta (tags and so on) */
export function Item({
  title,
  href,
  onPress,
  disabled,
  done = false,
  doneLabel,
  current = false,
  value,
  meta,
  media,
  actions,
  className,
  children,
  ...rest
}: ItemProps) {
  const t = useMessages();
  const text = (
    <>
      {title}
      {done && <span className="nv-visually-hidden">{doneLabel ?? t.done}</span>}
    </>
  );
  const mark = done ? <Icon name="check" /> : media;
  return (
    <li className={cx(itemClass(done), className)} aria-current={current ? 'true' : undefined} {...rest}>
      {mark != null && <span className="nv-item__media">{mark}</span>}
      <div className="nv-item__body">
        <p className="nv-item__title">
          {href != null ? (
            <a className="nv-item__link" href={href}>
              {text}
            </a>
          ) : onPress ? (
            <button type="button" className="nv-item__link" disabled={disabled} onClick={onPress}>
              {text}
            </button>
          ) : (
            text
          )}
        </p>
        {meta != null && <p className="nv-meta">{meta}</p>}
        {children}
      </div>
      {value != null && <span className="nv-item__value">{value}</span>}
      {actions != null && <div className="nv-item__actions">{actions}</div>}
    </li>
  );
}

export type EmptyProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  /** One line on why it is empty */
  title: string;
  icon?: IconName;
  /** Element to use instead of the icon */
  iconNode?: ReactNode;
};

/** Empty state: an icon, why it is empty, and what to do next (children: a sentence and a Button) */
export function Empty({ title, icon, iconNode, className, children, ...rest }: EmptyProps) {
  return (
    <div className={cx('nv-empty', className)} {...rest}>
      {(iconNode != null || icon) && (
        <span className="nv-empty__icon" aria-hidden="true">
          {iconNode ?? <Icon name={icon!} />}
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
  /** Stays at the left edge of the screen; on narrow screens it becomes a band at the top */
  fixed?: boolean;
};

/** App sidebar: the main navigation column of an app on wide screens (on phones, use fixed or IconNav variant="bottom") */
export function Sidebar({ label, fixed = false, className, ...rest }: SidebarProps) {
  const t = useMessages();
  return <nav className={cx(sidebarClass(fixed), className)} aria-label={label ?? t.main} {...rest} />;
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
  /** Element to use instead of the icon */
  iconNode?: ReactNode;
  /** The current page (aria-current="page") */
  current?: boolean;
};

export function SidebarLink({ icon, iconNode, current, className, children, ...rest }: SidebarLinkProps) {
  return (
    <li>
      <a className={cx('nv-sidebar__link', className)} aria-current={current ? 'page' : undefined} {...rest}>
        {iconNode ?? (icon && <Icon name={icon} />)}
        {children}
      </a>
    </li>
  );
}

/** Pinned to the bottom of the sidebar (the account menu and so on) */
export function SidebarFooter({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('nv-sidebar__footer', className)} {...rest} />;
}
