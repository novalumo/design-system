import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  ElementRef,
  ViewEncapsulation,
  afterNextRender,
  booleanAttribute,
  computed,
  inject,
  input,
  model,
  numberAttribute,
  viewChild,
  viewChildren,
  DestroyRef,
} from '@angular/core';
import {
  bindDropdown,
  dotClass,
  footerClass,
  footerTheme,
  navbarClass,
  nextTabIndex,
  paginationItems,
  paginationSteps,
  socialLabels,
  socialPaths,
  stepState,
  type DotTone,
  type FooterTone,
  type FooterVariant,
  type NavbarVariant,
  type SocialNetwork,
} from '@novalumo/ui-core';
import { NgTemplateOutlet } from '@angular/common';
import { NvArrow, NvIcon } from './icon.ts';
import { injectMessages } from './locale.ts';

/** Navbar. `<nav nvNavbar>` holding NvNavbarBrand, NvNavbarLinks and NvNavbarActions */
@Directive({
  selector: 'nav[nvNavbar]',
  host: { '[attr.aria-label]': 'label()', '[class]': 'cls()' },
})
export class NvNavbar {
  /** Name of the nav (aria-label). Defaults to “Main” */
  readonly label = input(injectMessages().main);
  /** floating (a floating pill, the default), bar (a full-width band), plain (no surface) or corporate (a taller full-width band with underlined links) */
  readonly variant = input<NavbarVariant>('floating');
  /** Centre the links */
  readonly center = input(false, { transform: booleanAttribute });
  /** Frosted glass (defaults by variant) */
  readonly glass = input<boolean | undefined, unknown>(undefined, {
    transform: (v: unknown) => (v == null ? undefined : booleanAttribute(v)),
  });
  protected readonly cls = computed(() => navbarClass({ variant: this.variant(), center: this.center(), glass: this.glass() }));
}

/** Logo and site name at the left of the navbar */
@Directive({ selector: 'a[nvNavbarBrand]', host: { class: 'nv-navbar__brand' } })
export class NvNavbarBrand {}

/** Buttons at the right of the navbar */
@Directive({ selector: 'div[nvNavbarActions]', host: { class: 'nv-navbar__actions' } })
export class NvNavbarActions {}

/** The navbar's links. Holds `<li><a nvNavbarLink></a></li>` */
@Directive({ selector: 'ul[nvNavbarLinks]', host: { class: 'nv-navbar__links' } })
export class NvNavbarLinks {}

/** Navbar link. current marks the current page (RouterLinkActive's ariaCurrentWhenActive works too) */
@Directive({
  selector: 'a[nvNavbarLink]',
  host: { class: 'nv-navbar__link', '[attr.aria-current]': 'current() ? "page" : null' },
})
export class NvNavbarLink {
  readonly current = input(false, { transform: booleanAttribute });
}

/** Navbar dropdown (`<li nvNavbarDropdown label="Products">` inside NvNavbarLinks). An outside click or Esc closes it */
@Component({
  selector: 'li[nvNavbarDropdown]',
  imports: [NvIcon],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-navbar__item' },
  template: `<details #details class="nv-dropdown" [class.nv-dropdown--mega]="mega()"><summary class="nv-navbar__link">{{ label() }}<svg nvIcon="chevron"></svg></summary><div class="nv-dropdown__panel nv-glass"><ng-content /></div></details>`,
})
export class NvNavbarDropdown {
  readonly label = input.required<string>();
  /** Make it a mega menu across the navbar */
  readonly mega = input(false, { transform: booleanAttribute });
  private readonly details = viewChild.required<ElementRef<HTMLDetailsElement>>('details');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => destroyRef.onDestroy(bindDropdown(this.details().nativeElement)));
  }
}

/** Link group (a heading plus `<li><a nvLinkGroupItem></a></li>` items) */
@Component({
  selector: 'div[nvLinkGroup]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-linkgroup' },
  template: `@if (heading() != null) {<p class="nv-linkgroup__title">{{ heading() }}</p>}<ul class="nv-linkgroup__list"><ng-content /></ul>`,
})
export class NvLinkGroup {
  readonly heading = input<string>();
}

/** One NvLinkGroup row. description is small text underneath */
@Component({
  selector: 'a[nvLinkGroupItem]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-linkgroup__link', '[attr.aria-current]': 'current() ? "page" : null' },
  template: `<span><ng-content /></span>@if (description() != null) {<span class="nv-linkgroup__desc">{{ description() }}</span>}`,
})
export class NvLinkGroupItem {
  readonly current = input(false, { transform: booleanAttribute });
  readonly description = input<string>();
}

/** A row of social icons. Holds `<li><a nvSocialLink network="github"></a></li>` */
@Directive({ selector: 'ul[nvSocialLinks]', host: { class: 'nv-social', '[attr.aria-label]': 'label()' } })
export class NvSocialLinks {
  readonly label = input(injectMessages().social);
}

/** Social icon link. Without label, the service name is announced */
@Component({
  selector: 'a[nvSocialLink]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-social__link', '[attr.aria-label]': 'label() ?? names[network()]' },
  template: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path [attr.d]="paths[network()]" fill="currentColor" /></svg>`,
})
export class NvSocialLink {
  readonly network = input.required<SocialNetwork>();
  readonly label = input<string>();
  protected readonly names = socialLabels;
  protected readonly paths = socialPaths;
}

/** Footer. Holds NvFooterBrand, NvFooterNav and NvFooterBottom */
@Directive({
  selector: 'footer[nvFooter]',
  host: { '[class]': 'cls()', '[attr.data-theme]': 'theme()' },
})
export class NvFooter {
  /** columns (brand plus columns, the default), simple (one row), centered or corporate (a full-bleed band aligned to the page width) */
  readonly variant = input<FooterVariant>('columns');
  /** '' (a thin line on top), muted (a pale surface) or ink (a dark surface) */
  readonly tone = input<FooterTone>('');
  protected readonly cls = computed(() => footerClass(this.variant(), this.tone()));
  protected readonly theme = computed(() => footerTheme(this.tone()) ?? null);
}

/** The footer's logo, description and social links */
@Directive({ selector: 'div[nvFooterBrand]', host: { class: 'nv-footer__brand' } })
export class NvFooterBrand {}

/** The footer's link columns (NvLinkGroups) */
@Directive({ selector: 'nav[nvFooterNav]', host: { class: 'nv-footer__nav', '[attr.aria-label]': 'label()' } })
export class NvFooterNav {
  readonly label = input(injectMessages().footer);
}

/** The footer's bottom row (copyright and so on) */
@Directive({ selector: 'div[nvFooterBottom]', host: { class: 'nv-footer__bottom' } })
export class NvFooterBottom {}

export type TabItem = { value: string; label: string; disabled?: boolean; controls?: string };

/** Tabs (segment). `<div nvTabs label="Period" [items]="items" [(value)]="range">`. Chosen by click and the left, right, Home and End keys */
@Component({
  selector: 'div[nvTabs]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'tablist', class: 'nv-tabs', '[attr.aria-label]': 'label()' },
  template: `@for (item of items(); track item.value; let i = $index) {<button #tab type="button" role="tab" class="nv-tab" [attr.aria-selected]="item.value === current() ? 'true' : 'false'" [attr.aria-controls]="item.controls ?? null" [attr.tabindex]="item.value === current() ? 0 : -1" [disabled]="item.disabled ?? false" (click)="select(i)" (keydown)="onKeyDown($event, i)" >{{ item.label }}</button>}`,
})
export class NvTabs {
  readonly items = input.required<TabItem[]>();
  /** Name of the tab list */
  readonly label = input.required<string>();
  readonly value = model<string>();
  protected readonly current = computed(() => this.value() ?? this.items()[0]?.value);
  private readonly tabs = viewChildren<ElementRef<HTMLButtonElement>>('tab');

  protected select(i: number): void {
    const item = this.items()[i];
    if (!item || item.disabled) return;
    this.value.set(item.value);
    this.tabs()[i]?.nativeElement.focus();
  }

  protected onKeyDown(e: KeyboardEvent, i: number): void {
    const next = nextTabIndex(e.key, i, this.items().length);
    if (next === null) return;
    e.preventDefault();
    this.select(next);
  }
}

export type BreadcrumbItem = { label: string; href?: string };

/** Breadcrumbs. `<nav nvBreadcrumb [items]="items">`. The last item is the current page */
@Component({
  selector: 'nav[nvBreadcrumb]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.aria-label]': 'label()' },
  template: `<ol class="nv-breadcrumb">@for (item of items(); track $index; let last = $last) {<li [attr.aria-current]="last ? 'page' : null">@if (item.href && !last) {<a class="nv-link" [href]="item.href">{{ item.label }}</a>} @else {<ng-container>{{ item.label }}</ng-container>}</li>}</ol>`,
})
export class NvBreadcrumb {
  readonly items = input.required<BreadcrumbItem[]>();
  readonly label = input(injectMessages().breadcrumb);
}

/** Pagination. `<nav nvPagination [current]="6" [total]="12" [href]="toHref">`, with gaps collapsed into “…” */
@Component({
  selector: 'nav[nvPagination]',
  imports: [NvIcon, NgTemplateOutlet],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.aria-label]': 'label()' },
  template: `<ol class="nv-pagination">@if (prevNext()) {<ng-container *ngTemplateOutlet="step; context: { kind: 'prev', page: steps().prev, label: prevLabel() }" />} @for (item of items(); track item.type === 'gap' ? item.key : item.page) { @if (item.type === 'gap') {<li><span aria-hidden="true">…</span></li>} @else {<li><a [href]="href()(item.page)" [attr.aria-current]="item.current ? 'page' : null" [attr.aria-label]="pageLabel()(item.page)">{{ item.page }}</a></li>} } @if (prevNext()) {<ng-container *ngTemplateOutlet="step; context: { kind: 'next', page: steps().next, label: nextLabel() }" />}</ol><ng-template #step let-kind="kind" let-page="page" let-label="label">@if (page) {<li><a [class]="'nv-pagination__' + kind" [href]="href()(page)" [attr.rel]="kind" [attr.aria-label]="label" ><svg nvIcon="arrow"></svg ></a></li>} @else {<li aria-hidden="true"><span [class]="'nv-pagination__' + kind"><svg nvIcon="arrow"></svg></span></li>}</ng-template>`,
})
export class NvPagination {
  readonly current = input.required({ transform: numberAttribute });
  readonly total = input.required({ transform: numberAttribute });
  /** Builds the link target from a page number */
  readonly href = input.required<(page: number) => string>();
  readonly label = input(injectMessages().pagination);
  /** The “Page n” label for screen readers */
  readonly pageLabel = input<(page: number) => string>(injectMessages().page);
  /** Shows round previous and next arrows at both ends, faded and disabled on the first and last pages */
  readonly prevNext = input(false, { transform: booleanAttribute });
  readonly prevLabel = input(injectMessages().prevPage);
  readonly nextLabel = input(injectMessages().nextPage);
  protected readonly items = computed(() => paginationItems(this.current(), this.total()));
  protected readonly steps = computed(() => paginationSteps(this.current(), this.total()));
}

export type StepItem = { title: string; description?: string };

/** Steps. `<ol nvSteps [items]="items" [current]="2">`. Done steps are filled with ink, the current one with the gradient */
@Component({
  selector: 'ol[nvSteps]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-steps' },
  template: `@for (item of items(); track $index; let i = $index) {<li [attr.data-done]="state(i) === 'done' ? '' : null" [attr.aria-current]="state(i) === 'current' ? 'step' : null"><span ><strong>{{ item.title }}</strong>@if (item.description != null) {<br />{{ item.description }}}</span></li>}`,
})
export class NvSteps {
  readonly items = input.required<StepItem[]>();
  /** The current step (from 1) */
  readonly current = input.required({ transform: numberAttribute });
  protected state(i: number) {
    return stepState(i, this.current());
  }
}

/** List. Holds `<li><a nvListItem></a></li>` */
@Directive({ selector: 'ul[nvList]', host: { class: 'nv-list' } })
export class NvList {}

/** A list row (the whole row is a link, with a round arrow on the right) */
@Component({
  selector: 'a[nvListItem]',
  imports: [NvArrow],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-list__row' },
  template: `@if (meta() != null) {<span class="nv-meta">{{ meta() }}</span>}<span class="nv-list__title">{{ heading() }}</span><span nvArrow></span>`,
})
export class NvListItem {
  readonly heading = input.required<string>();
  /** Date or tags shown on top */
  readonly meta = input<string>();
}

/** Timeline. Holds `<li nvTimelineItem>` */
@Directive({ selector: 'ol[nvTimeline]', host: { class: 'nv-timeline' } })
export class NvTimeline {}

/** One timeline entry. `<li nvTimelineItem heading="Released" time="2026.12.19" datetime="2026-12-19" tone="mint">Body</li>` */
@Component({
  selector: 'li[nvTimelineItem]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-timeline__item' },
  template: `<span [class]="dot()" aria-hidden="true"></span>@if (time() != null) {<time class="nv-meta" [attr.datetime]="datetime()">{{ time() }}</time>}<p class="nv-timeline__title">{{ heading() }}</p><div class="nv-timeline__body"><ng-content /></div>`,
})
export class NvTimelineItem {
  readonly heading = input.required<string>();
  /** Displayed date (for example 2026.12.19) */
  readonly time = input<string>();
  /** datetime of the time element (for example 2026-12-19) */
  readonly datetime = input<string>();
  readonly tone = input<DotTone>('');
  protected readonly dot = computed(() => dotClass(this.tone()));
}

/** Disclosure. `<details nvAccordion summary="Question">Answer</details>`. Works with just <details> and <summary> */
@Component({
  selector: 'details[nvAccordion]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-accordion' },
  template: `<summary>{{ summary() }}</summary><div><ng-content /></div>`,
})
export class NvAccordion {
  readonly summary = input.required<string>();
}
