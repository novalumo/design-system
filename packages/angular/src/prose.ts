import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Directive,
  ElementRef,
  Renderer2,
  ViewEncapsulation,
  afterNextRender,
  booleanAttribute,
  computed,
  effect,
  inject,
  input,
} from '@angular/core';
import { bindToc, dotClass, tocHTML, type DotTone, type TocItem } from '@novalumo/ui-core';

/** Prose: typesets the plain HTML inside (headings, paragraphs, lists, quotes, code, tables, images). `<div nvProse size="lg">…</div>`. size="lg" is for articles (18px) */
@Directive({ selector: '[nvProse]', host: { class: 'nv-prose', '[class.nv-prose--lg]': "size() === 'lg'" } })
export class NvProse {
  readonly size = input<'md' | 'lg'>('md');
}

/**
 * Table of contents: links to headings on the page. `<nav nvToc label="Contents" heading="Contents" [items]="headings"></nav>`.
 * The current heading follows scrolling with aria-current. core draws the contents. collapsible makes it collapsible
 */
@Directive({ selector: 'nav[nvToc]', host: { class: 'nv-toc', '[attr.aria-label]': 'label()' } })
export class NvToc {
  readonly items = input.required<TocItem[]>();
  readonly label = input.required<string>();
  /** Visible title (named heading because title clashes with the HTML attribute) */
  readonly heading = input<string>();
  readonly collapsible = input(false, { transform: booleanAttribute });
  /** With collapsible, start open */
  readonly open = input(true, { transform: booleanAttribute });

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const renderer = inject(Renderer2);
    // The template's [innerHTML] sanitizer drops attributes, so Renderer sets it
    effect(() =>
      renderer.setProperty(
        el,
        'innerHTML',
        tocHTML(this.items(), { label: this.label(), title: this.heading(), collapsible: this.collapsible(), open: this.open() }),
      ),
    );
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => destroyRef.onDestroy(bindToc(el)));
  }
}

/** Page header: label (dot plus words), h1 and lead. `<header nvPageHeader eyebrow="About" heading="Company" lead="…"></header>`. Content follows the lead (a search field and so on) */
@Component({
  selector: 'header[nvPageHeader]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-page-header' },
  template: `@if (eyebrow() != null) {<span class="nv-tag"><span [class]="dot()" aria-hidden="true"></span>{{ eyebrow() }}</span>}<h1 class="nv-heading nv-page-header__title">{{ heading() }}</h1>@if (lead() != null) {<p class="nv-page-header__lead">{{ lead() }}</p>}<ng-content />`,
})
export class NvPageHeader {
  /** Heading (named heading because title clashes with the HTML attribute) */
  readonly heading = input.required<string>();
  readonly eyebrow = input<string>();
  /** Colour of the label's dot */
  readonly tone = input<DotTone>('mint');
  readonly lead = input<string>();
  protected readonly dot = computed(() => dotClass(this.tone()));
}

/** Section header: label (dot plus words), heading and lead. `<div nvSectionHeader eyebrow="News" heading="Latest" lead="…"><a nvButton …>All</a></div>`. Content is actions on the right */
@Component({
  selector: 'div[nvSectionHeader]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-section-header' },
  template: `<div class="nv-section-header__text">@if (eyebrow() != null) {<span class="nv-tag"><span [class]="dot()" aria-hidden="true"></span>{{ eyebrow() }}</span>}@if (level() === 3) {<h3 class="nv-heading nv-section-header__title">{{ heading() }}</h3>} @else {<h2 class="nv-heading nv-section-header__title">{{ heading() }}</h2>}@if (lead() != null) {<p class="nv-section-header__lead">{{ lead() }}</p>}</div><ng-content />`,
})
export class NvSectionHeader {
  readonly heading = input.required<string>();
  /** Heading level. Defaults to 2 */
  readonly level = input<2 | 3>(2);
  readonly lead = input<string>();
  readonly eyebrow = input<string>();
  /** Colour of the label's dot */
  readonly tone = input<DotTone>('mint');
  protected readonly dot = computed(() => dotClass(this.tone()));
}

/** Description list (company profiles, job postings and so on). Holds `<div nvDescriptionItem term="Capital">¥1,000,000</div>` */
@Directive({ selector: 'dl[nvDescriptionList]', host: { class: 'nv-dl' } })
export class NvDescriptionList {}

/** One row: term is the term, the content the description */
@Component({
  selector: 'div[nvDescriptionItem]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-dl__row' },
  template: `<dt class="nv-dl__term">{{ term() }}</dt><dd class="nv-dl__desc"><ng-content /></dd>`,
})
export class NvDescriptionItem {
  readonly term = input.required<string>();
}
