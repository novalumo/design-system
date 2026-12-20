import type { JSX } from '@solidjs/web';
import { omit } from 'solid-js';
import { cx, type IconName } from '@novalumo/ui-core';
import { Icon } from './icon.tsx';
import { useMessages } from './locale.tsx';

/** Item list: rows of things a person keeps (bookmarks, files). For links to pages, use List */
export function ItemList(props: JSX.HTMLAttributes<HTMLUListElement>) {
  const rest = omit(props, 'class');
  return <ul class={cx('nv-items', props.class as string)} {...rest} />;
}

export type TableProps = JSX.HTMLAttributes<HTMLDivElement> & { label: string };

/** Data table. label names the scrolling region; children are the table's rows (thead, tbody). Put nv-table__num on number cells */
export function Table(props: TableProps) {
  const rest = omit(props, 'label', 'class', 'children');
  // A focusable region lets the keyboard scroll a table wider than the screen (WCAG 2.1.1)
  return (
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
    <div class={cx('nv-table', props.class as string)} role="region" aria-label={props.label} tabindex={0} {...rest}>
      <table>{props.children}</table>
    </div>
  );
}

export type ItemProps = Omit<JSX.HTMLAttributes<HTMLLIElement>, 'title'> & {
  title: string;
  /** Makes the whole row open this link (the actions stay pressable) */
  href?: string;
  /** Source, date and so on, under the title */
  meta?: JSX.Element;
  /** A thumbnail or icon on the left (an <img> or <Icon>) */
  media?: JSX.Element;
  /** Buttons on the right (icon-only Buttons, a drag handle) */
  actions?: JSX.Element;
};

/** One row of an ItemList. children go under the title and meta (tags and so on) */
export function Item(props: ItemProps) {
  const rest = omit(props, 'title', 'href', 'meta', 'media', 'actions', 'class', 'children');
  return (
    <li class={cx('nv-item', props.class as string)} {...rest}>
      {props.media != null && <span class="nv-item__media">{props.media}</span>}
      <div class="nv-item__body">
        <p class="nv-item__title">
          {props.href != null ? (
            <a class="nv-item__link" href={props.href}>
              {props.title}
            </a>
          ) : (
            props.title
          )}
        </p>
        {props.meta != null && <p class="nv-meta">{props.meta}</p>}
        {props.children}
      </div>
      {props.actions != null && <div class="nv-item__actions">{props.actions}</div>}
    </li>
  );
}

export type EmptyProps = Omit<JSX.HTMLAttributes<HTMLDivElement>, 'title'> & {
  /** One line on why it is empty */
  title: string;
  icon?: IconName;
};

/** Empty state: an icon, why it is empty, and what to do next (children: a sentence and a Button) */
export function Empty(props: EmptyProps) {
  const rest = omit(props, 'title', 'icon', 'class', 'children');
  return (
    <div class={cx('nv-empty', props.class as string)} {...rest}>
      {props.icon && (
        <span class="nv-empty__icon">
          <Icon name={props.icon} />
        </span>
      )}
      <p class="nv-empty__title">{props.title}</p>
      <div class="nv-empty__body">{props.children}</div>
    </div>
  );
}

export type SidebarProps = JSX.HTMLAttributes<HTMLElement> & {
  /** Name of the navigation landmark */
  label?: string;
};

/** App sidebar: the main navigation column of an app on wide screens (on phones, use IconNav variant="bottom") */
export function Sidebar(props: SidebarProps) {
  const t = useMessages();
  const rest = omit(props, 'label', 'class');
  return <nav class={cx('nv-sidebar', props.class as string)} aria-label={props.label ?? t.main} {...rest} />;
}

/** The app's logo and name at the top of the sidebar */
export function SidebarBrand(props: JSX.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const rest = omit(props, 'class');
  return <a class={cx('nv-sidebar__brand', props.class as string)} {...rest} />;
}

export type SidebarSectionProps = JSX.HTMLAttributes<HTMLDivElement> & {
  /** Small heading above the links */
  label?: string;
};

/** A group of SidebarLinks */
export function SidebarSection(props: SidebarSectionProps) {
  const rest = omit(props, 'label', 'class', 'children');
  return (
    <div class={cx('nv-sidebar__section', props.class as string)} {...rest}>
      {props.label != null && <p class="nv-sidebar__label">{props.label}</p>}
      <ul class="nv-sidebar__links">{props.children}</ul>
    </div>
  );
}

export type SidebarLinkProps = JSX.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  icon?: IconName;
  /** The current page (aria-current="page") */
  current?: boolean;
};

export function SidebarLink(props: SidebarLinkProps) {
  const rest = omit(props, 'icon', 'current', 'class', 'children');
  return (
    <li>
      <a class={cx('nv-sidebar__link', props.class as string)} aria-current={props.current ? 'page' : undefined} {...rest}>
        {props.icon && <Icon name={props.icon} />}
        {props.children}
      </a>
    </li>
  );
}

/** Pinned to the bottom of the sidebar (the account menu and so on) */
export function SidebarFooter(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const rest = omit(props, 'class');
  return <div class={cx('nv-sidebar__footer', props.class as string)} {...rest} />;
}
