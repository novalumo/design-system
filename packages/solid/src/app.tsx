import type { JSX } from '@solidjs/web';
import { omit } from 'solid-js';
import { cx, itemClass, itemListClass, sidebarClass, type IconName, type ItemListVariant } from '@novalumo/ui-core';
import { Icon } from './icon.tsx';
import { useMessages } from './locale.tsx';

export type ItemListProps = JSX.HTMLAttributes<HTMLElement> & {
  /** rows (the default) or cards, each row on its own surface */
  variant?: ItemListVariant;
  /** Numbers the rows (<ol>), for a ranking */
  ordered?: boolean;
};

/** Item list: rows of things a person keeps (bookmarks, files), does (tasks) or ranks. For links to pages, use List */
export function ItemList(props: ItemListProps) {
  const rest = omit(props, 'variant', 'ordered', 'class');
  const cls = () => cx(itemListClass({ variant: props.variant, ordered: props.ordered }), props.class as string);
  return props.ordered ? (
    <ol class={cls()} {...(rest as JSX.HTMLAttributes<HTMLOListElement>)} />
  ) : (
    <ul class={cls()} {...(rest as JSX.HTMLAttributes<HTMLUListElement>)} />
  );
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
  value?: JSX.Element;
  /** Source, date and so on, under the title */
  meta?: JSX.Element;
  /** A thumbnail or icon on the left (an <img> or <Icon>) */
  media?: JSX.Element;
  /** Buttons on the right (icon-only Buttons, a drag handle) */
  actions?: JSX.Element;
};

/** One row of an ItemList. children go under the title and meta (tags and so on) */
export function Item(props: ItemProps) {
  const t = useMessages();
  const rest = omit(
    props,
    'title',
    'href',
    'onPress',
    'disabled',
    'done',
    'doneLabel',
    'current',
    'value',
    'meta',
    'media',
    'actions',
    'class',
    'children',
  );
  const text = () => (
    <>
      {props.title}
      {props.done && <span class="nv-visually-hidden">{props.doneLabel ?? t.done}</span>}
    </>
  );
  return (
    <li class={cx(itemClass(props.done ?? false), props.class as string)} aria-current={props.current ? 'true' : undefined} {...rest}>
      {props.done ? (
        <span class="nv-item__media">
          <Icon name="check" />
        </span>
      ) : (
        props.media != null && <span class="nv-item__media">{props.media}</span>
      )}
      <div class="nv-item__body">
        <p class="nv-item__title">
          {props.href != null ? (
            <a class="nv-item__link" href={props.href}>
              {text()}
            </a>
          ) : props.onPress ? (
            <button type="button" class="nv-item__link" disabled={props.disabled} onClick={() => props.onPress?.()}>
              {text()}
            </button>
          ) : (
            text()
          )}
        </p>
        {props.meta != null && <p class="nv-meta">{props.meta}</p>}
        {props.children}
      </div>
      {props.value != null && <span class="nv-item__value">{props.value}</span>}
      {props.actions != null && <div class="nv-item__actions">{props.actions}</div>}
    </li>
  );
}

export type EmptyProps = Omit<JSX.HTMLAttributes<HTMLDivElement>, 'title'> & {
  /** One line on why it is empty */
  title: string;
  icon?: IconName;
  /** Element to use instead of the icon */
  iconNode?: JSX.Element;
};

/** Empty state: an icon, why it is empty, and what to do next (children: a sentence and a Button) */
export function Empty(props: EmptyProps) {
  const rest = omit(props, 'title', 'icon', 'iconNode', 'class', 'children');
  return (
    <div class={cx('nv-empty', props.class as string)} {...rest}>
      {(props.iconNode != null || props.icon) && (
        <span class="nv-empty__icon" aria-hidden="true">
          {props.iconNode ?? <Icon name={props.icon!} />}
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
  /** Stays at the left edge of the screen; on narrow screens it becomes a band at the top */
  fixed?: boolean;
};

/** App sidebar: the main navigation column of an app on wide screens (on phones, use fixed or IconNav variant="bottom") */
export function Sidebar(props: SidebarProps) {
  const t = useMessages();
  const rest = omit(props, 'label', 'fixed', 'class');
  return <nav class={cx(sidebarClass(props.fixed ?? false), props.class as string)} aria-label={props.label ?? t.main} {...rest} />;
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
  /** Element to use instead of the icon */
  iconNode?: JSX.Element;
  /** The current page (aria-current="page") */
  current?: boolean;
};

export function SidebarLink(props: SidebarLinkProps) {
  const rest = omit(props, 'icon', 'iconNode', 'current', 'class', 'children');
  return (
    <li>
      <a class={cx('nv-sidebar__link', props.class as string)} aria-current={props.current ? 'page' : undefined} {...rest}>
        {props.iconNode ?? (props.icon && <Icon name={props.icon} />)}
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
