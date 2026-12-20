import type { JSX } from '@solidjs/web';
import { createSignal, For, omit, onSettled } from 'solid-js';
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
import { ariaBool } from './util.ts';
import { useMessages } from './locale.tsx';

export type NavbarProps = JSX.HTMLAttributes<HTMLElement> & {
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
export function Navbar(props: NavbarProps) {
  const t = useMessages();
  const rest = omit(props, 'label', 'variant', 'center', 'glass', 'class');
  return (
    <nav
      aria-label={props.label ?? t.main}
      class={cx(
        navbarClass({ variant: props.variant ?? 'floating', center: props.center ?? false, glass: props.glass }),
        props.class as string,
      )}
      {...rest}
    />
  );
}

/** Logo and site name at the left of the navbar */
export function NavbarBrand(props: JSX.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const rest = omit(props, 'class');
  return <a class={cx('nv-navbar__brand', props.class as string)} {...rest} />;
}

/** Buttons at the right of the navbar */
export function NavbarActions(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const rest = omit(props, 'class');
  return <div class={cx('nv-navbar__actions', props.class as string)} {...rest} />;
}

export type NavbarDropdownProps = Omit<JSX.DetailsHtmlAttributes<HTMLDetailsElement>, 'children'> & {
  label: JSX.Element;
  /** Make it a mega menu across the navbar */
  mega?: boolean;
  /** Contents (LinkGroups) */
  children?: JSX.Element;
};

/** Navbar dropdown (placed inside NavbarLinks). Opens with <details>; an outside click or Esc closes it */
export function NavbarDropdown(props: NavbarDropdownProps) {
  const rest = omit(props, 'label', 'mega', 'class', 'children');
  let el: HTMLDetailsElement | undefined;
  onSettled(() => (el ? bindDropdown(el) : undefined));
  return (
    <li class="nv-navbar__item">
      <details ref={(d) => (el = d)} class={cx('nv-dropdown', props.mega && 'nv-dropdown--mega', props.class as string)} {...rest}>
        <summary class="nv-navbar__link">
          {props.label}
          <Icon name="chevron" />
        </summary>
        <div class="nv-dropdown__panel nv-glass">{props.children}</div>
      </details>
    </li>
  );
}

export type LinkGroupProps = Omit<JSX.HTMLAttributes<HTMLDivElement>, 'title'> & { title?: JSX.Element };

/** Link group (a heading plus LinkGroupItems) */
export function LinkGroup(props: LinkGroupProps) {
  const rest = omit(props, 'title', 'class', 'children');
  return (
    <div class={cx('nv-linkgroup', props.class as string)} {...rest}>
      {props.title != null && <p class="nv-linkgroup__title">{props.title}</p>}
      <ul class="nv-linkgroup__list">{props.children}</ul>
    </div>
  );
}

export type LinkGroupItemProps = JSX.AnchorHTMLAttributes<HTMLAnchorElement> & { current?: boolean; description?: JSX.Element };

/** One LinkGroup row. description is small text underneath */
export function LinkGroupItem(props: LinkGroupItemProps) {
  const rest = omit(props, 'current', 'description', 'class', 'children');
  return (
    <li>
      <a class={cx('nv-linkgroup__link', props.class as string)} aria-current={props.current ? 'page' : undefined} {...rest}>
        <span>{props.children}</span>
        {props.description != null && <span class="nv-linkgroup__desc">{props.description}</span>}
      </a>
    </li>
  );
}

export type SocialLinksProps = JSX.HTMLAttributes<HTMLUListElement> & { label?: string };

/** A row of social icons */
export function SocialLinks(props: SocialLinksProps) {
  const t = useMessages();
  const rest = omit(props, 'label', 'class');
  return <ul aria-label={props.label ?? t.social} class={cx('nv-social', props.class as string)} {...rest} />;
}

export type SocialLinkProps = Omit<JSX.AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> & { network: SocialNetwork; label?: string };

// Solid's types lack focusable, the attribute that keeps IE and old Edge from focusing an SVG
const FOCUSABLE = { focusable: 'false' } as JSX.SvgSVGAttributes<SVGSVGElement>;

/** Social icon link. Without label, the service name is announced */
export function SocialLink(props: SocialLinkProps) {
  const rest = omit(props, 'network', 'label', 'class');
  return (
    <li>
      <a class={cx('nv-social__link', props.class as string)} aria-label={props.label ?? socialLabels[props.network]} {...rest}>
        <svg viewBox="0 0 24 24" aria-hidden="true" {...FOCUSABLE}>
          <path d={socialPaths[props.network]} fill="currentColor" />
        </svg>
      </a>
    </li>
  );
}

export type FooterProps = JSX.HTMLAttributes<HTMLElement> & {
  /** columns (brand plus columns, the default), simple (one row), centered or corporate (a full-bleed band aligned to the page width) */
  variant?: FooterVariant;
  /** '' (a thin line on top), muted (a pale surface) or ink (a dark surface) */
  tone?: FooterTone;
  /** Bottom row (copyright and so on) */
  bottom?: JSX.Element;
};

/** Footer. Holds FooterBrand and FooterNav */
export function Footer(props: FooterProps) {
  const rest = omit(props, 'variant', 'tone', 'bottom', 'class', 'children');
  return (
    <footer
      class={cx(footerClass(props.variant ?? 'columns', props.tone ?? ''), props.class as string)}
      data-theme={footerTheme(props.tone ?? '')}
      {...rest}
    >
      {props.children}
      {props.bottom != null && <div class="nv-footer__bottom">{props.bottom}</div>}
    </footer>
  );
}

/** The footer's logo, description and social links */
export function FooterBrand(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const rest = omit(props, 'class');
  return <div class={cx('nv-footer__brand', props.class as string)} {...rest} />;
}

export type FooterNavProps = JSX.HTMLAttributes<HTMLElement> & { label?: string };

/** The footer's link columns (LinkGroups) */
export function FooterNav(props: FooterNavProps) {
  const t = useMessages();
  const rest = omit(props, 'label', 'class');
  return <nav aria-label={props.label ?? t.footer} class={cx('nv-footer__nav', props.class as string)} {...rest} />;
}

export function NavbarLinks(props: JSX.HTMLAttributes<HTMLUListElement>) {
  const rest = omit(props, 'class');
  return <ul class={cx('nv-navbar__links', props.class as string)} {...rest} />;
}

export type NavbarLinkProps = JSX.AnchorHTMLAttributes<HTMLAnchorElement> & { current?: boolean };

export function NavbarLink(props: NavbarLinkProps) {
  const rest = omit(props, 'current', 'class');
  return (
    <li>
      <a class={cx('nv-navbar__link', props.class as string)} aria-current={props.current ? 'page' : undefined} {...rest} />
    </li>
  );
}

export type TabItem = { value: string; label: JSX.Element; disabled?: boolean; controls?: string };
export type TabsProps = Omit<JSX.HTMLAttributes<HTMLDivElement>, 'onChange'> & {
  items: TabItem[];
  /** Name of the tab list */
  label: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};

/** Tabs (segment). Chosen by click and the left, right, Home and End keys */
export function Tabs(props: TabsProps) {
  const rest = omit(props, 'items', 'label', 'value', 'defaultValue', 'onValueChange', 'class');
  const [inner, setInner] = createSignal(props.defaultValue ?? props.items[0]?.value);
  const current = () => props.value ?? inner();
  const refs: Array<HTMLButtonElement | undefined> = [];
  const select = (i: number) => {
    const item = props.items[i];
    if (!item || item.disabled) return;
    if (props.value === undefined) setInner(item.value);
    props.onValueChange?.(item.value);
    refs[i]?.focus();
  };
  const onKeyDown = (e: KeyboardEvent, i: number) => {
    const next = nextTabIndex(e.key, i, props.items.length);
    if (next === null) return;
    e.preventDefault();
    select(next);
  };
  return (
    <div role="tablist" aria-label={props.label} class={cx('nv-tabs', props.class as string)} {...rest}>
      <For each={props.items}>
        {(item, i) => (
          <button
            ref={(el) => (refs[i()] = el)}
            type="button"
            role="tab"
            class="nv-tab"
            aria-selected={ariaBool(item.value === current())}
            aria-controls={item.controls}
            tabindex={item.value === current() ? 0 : -1}
            disabled={item.disabled}
            onClick={() => select(i())}
            onKeyDown={(e) => onKeyDown(e, i())}
          >
            {item.label}
          </button>
        )}
      </For>
    </div>
  );
}

export type BreadcrumbItem = { label: JSX.Element; href?: string };
export type BreadcrumbProps = JSX.HTMLAttributes<HTMLElement> & { items: BreadcrumbItem[]; label?: string };

/** Breadcrumbs. The last item is the current page */
export function Breadcrumb(props: BreadcrumbProps) {
  const t = useMessages();
  const rest = omit(props, 'items', 'label', 'class');
  return (
    <nav aria-label={props.label ?? t.breadcrumb} class={props.class as string} {...rest}>
      <ol class="nv-breadcrumb">
        <For each={props.items}>
          {(item, i) => {
            const last = () => i() === props.items.length - 1;
            return (
              <li aria-current={last() ? 'page' : undefined}>
                {item.href && !last() ? (
                  <a class="nv-link" href={item.href}>
                    {item.label}
                  </a>
                ) : (
                  item.label
                )}
              </li>
            );
          }}
        </For>
      </ol>
    </nav>
  );
}

export type PaginationProps = JSX.HTMLAttributes<HTMLElement> & {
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

function PaginationStep(props: { kind: 'prev' | 'next'; page: number | null; href: (page: number) => string; label: string }) {
  const cls = () => `nv-pagination__${props.kind}`;
  return props.page ? (
    <li>
      <a class={cls()} href={props.href(props.page)} rel={props.kind} aria-label={props.label}>
        <Icon name="arrow" />
      </a>
    </li>
  ) : (
    <li aria-hidden="true">
      <span class={cls()}>
        <Icon name="arrow" />
      </span>
    </li>
  );
}

/** Pagination, with gaps collapsed into “…” */
export function Pagination(props: PaginationProps) {
  const t = useMessages();
  const rest = omit(props, 'current', 'total', 'href', 'label', 'pageLabel', 'prevNext', 'prevLabel', 'nextLabel', 'class');
  const steps = () => paginationSteps(props.current, props.total);
  const pageLabel = (p: number) => (props.pageLabel ?? t.page)(p);
  return (
    <nav aria-label={props.label ?? t.pagination} class={props.class as string} {...rest}>
      <ol class="nv-pagination">
        {props.prevNext && <PaginationStep kind="prev" page={steps().prev} href={props.href} label={props.prevLabel ?? t.prevPage} />}
        <For each={paginationItems(props.current, props.total)}>
          {(item) =>
            item.type === 'gap' ? (
              <li>
                <span aria-hidden="true">…</span>
              </li>
            ) : (
              <li>
                <a href={props.href(item.page)} aria-current={item.current ? 'page' : undefined} aria-label={pageLabel(item.page)}>
                  {item.page}
                </a>
              </li>
            )
          }
        </For>
        {props.prevNext && <PaginationStep kind="next" page={steps().next} href={props.href} label={props.nextLabel ?? t.nextPage} />}
      </ol>
    </nav>
  );
}

export type StepItem = { title: JSX.Element; description?: JSX.Element };
export type StepsProps = JSX.HTMLAttributes<HTMLOListElement> & { items: StepItem[]; /** The current step (from 1) */ current: number };

/** Steps. Done steps are filled with ink, the current one with the gradient */
export function Steps(props: StepsProps) {
  const rest = omit(props, 'items', 'current', 'class');
  return (
    <ol class={cx('nv-steps', props.class as string)} {...rest}>
      <For each={props.items}>
        {(item, i) => (
          <li {...stepAttrs(stepState(i(), props.current))}>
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
        )}
      </For>
    </ol>
  );
}

/** List */
export function List(props: JSX.HTMLAttributes<HTMLUListElement>) {
  const rest = omit(props, 'class');
  return <ul class={cx('nv-list', props.class as string)} {...rest} />;
}

export type ListItemProps = Omit<JSX.AnchorHTMLAttributes<HTMLAnchorElement>, 'title'> & {
  href: string;
  title: JSX.Element;
  /** Date or tags shown on top */
  meta?: JSX.Element;
};

/** A list row (the whole row is a link, with a round arrow on the right) */
export function ListItem(props: ListItemProps) {
  const rest = omit(props, 'title', 'meta', 'class');
  return (
    <li>
      <a class={cx('nv-list__row', props.class as string)} {...rest}>
        {props.meta != null && <span class="nv-meta">{props.meta}</span>}
        <span class="nv-list__title">{props.title}</span>
        <Arrow />
      </a>
    </li>
  );
}

/** Timeline. Holds TimelineItems */
export function Timeline(props: JSX.HTMLAttributes<HTMLOListElement>) {
  const rest = omit(props, 'class');
  return <ol class={cx('nv-timeline', props.class as string)} {...rest} />;
}

export type TimelineItemProps = Omit<JSX.LiHTMLAttributes<HTMLLIElement>, 'title'> & {
  title: JSX.Element;
  /** Displayed date (for example 2026.12.19) */
  time?: JSX.Element;
  /** datetime of the time element (for example 2026-12-19) */
  datetime?: string;
  /** Dot colour */
  tone?: DotTone;
};

/** One timeline entry: a dot, date, heading and body (children) joined by a vertical line */
export function TimelineItem(props: TimelineItemProps) {
  const rest = omit(props, 'title', 'time', 'datetime', 'tone', 'class', 'children');
  return (
    <li class={cx('nv-timeline__item', props.class as string)} {...rest}>
      <span class={dotClass(props.tone ?? '')} aria-hidden="true" />
      {props.time != null && (
        <time class="nv-meta" datetime={props.datetime}>
          {props.time}
        </time>
      )}
      <p class="nv-timeline__title">{props.title}</p>
      <div class="nv-timeline__body">{props.children}</div>
    </li>
  );
}

export type AccordionProps = Omit<JSX.DetailsHtmlAttributes<HTMLDetailsElement>, 'title'> & { summary: JSX.Element };

/** Disclosure. Works with just <details> and <summary> */
export function Accordion(props: AccordionProps) {
  const rest = omit(props, 'summary', 'class', 'children');
  return (
    <details class={cx('nv-accordion', props.class as string)} {...rest}>
      <summary>{props.summary}</summary>
      <div>{props.children}</div>
    </details>
  );
}
