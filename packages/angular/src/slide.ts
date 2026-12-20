import { ChangeDetectionStrategy, Component, ViewEncapsulation, booleanAttribute, computed, input, numberAttribute } from '@angular/core';
import {
  slideClass,
  slideColumnsClass,
  slideLevel,
  slidePageText,
  type SlideColumnsRatio,
  type SlideLayout,
  type SlideTone,
} from '@novalumo/ui-core';
import { injectMessages } from './locale.ts';

/**
 * Slide: a 16:9 frame with a label (dot plus words), title and lead, then the body (content).
 * `<section nvSlide [layout]="'cover'" heading="…" lead="…">…</section>`. The cover's title is an h1 and the others' an h2; level overrides it
 */
@Component({
  selector: 'section[nvSlide]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()' },
  template: `@if (heading() != null || eyebrow() != null || lead() != null) {<header class="nv-slide__head">@if (eyebrow() != null) {<span class="nv-tag"><span class="nv-dot nv-dot--mint" aria-hidden="true"></span>{{ eyebrow() }}</span>}@if (heading() != null) {@switch (h()) {@case (1) {<h1 class="nv-heading nv-slide__title">{{ heading() }}</h1>} @case (3) {<h3 class="nv-heading nv-slide__title">{{ heading() }}</h3>} @default {<h2 class="nv-heading nv-slide__title">{{ heading() }}</h2>}}}@if (lead() != null) {<p class="nv-slide__lead">{{ lead() }}</p>}</header>}<div class="nv-slide__body"><ng-content /></div>`,
})
export class NvSlide {
  /** Title (named heading because title clashes with the HTML attribute) */
  readonly heading = input<string>();
  readonly eyebrow = input<string>();
  readonly lead = input<string>();
  /** Arrangement. Defaults to content (title over the body) */
  readonly layout = input<SlideLayout>('content');
  /** Background. Defaults to canvas */
  readonly tone = input<SlideTone>('');
  /** Adds the circle-and-dot decoration */
  readonly decor = input(false, { transform: booleanAttribute });
  /** Title level. Defaults to 1 on the cover and 2 elsewhere */
  readonly level = input<1 | 2 | 3>();
  protected readonly cls = computed(() => slideClass({ layout: this.layout(), tone: this.tone(), decor: this.decor() }));
  protected readonly h = computed(() => this.level() ?? slideLevel(this.layout()));
}

/** Two columns on a slide. `<div nvSlideColumns [ratio]="'2:1'">`; each child is a column */
@Component({
  selector: 'div[nvSlideColumns]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()' },
  template: `<ng-content />`,
})
export class NvSlideColumns {
  /** Widths of the two columns. Defaults to 1:1 */
  readonly ratio = input<SlideColumnsRatio>('1:1');
  protected readonly cls = computed(() => slideColumnsClass(this.ratio()));
}

/**
 * Slide footer: the content (a logo and so on), the deck's name and the slide number along the bottom edge.
 * `<footer nvSlideFooter label="Novalumo" [page]="3" [total]="12">`
 */
@Component({
  selector: 'footer[nvSlideFooter]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-slide__footer' },
  template: `<ng-content />@if (label() != null) {<span>{{ label() }}</span>}@if (page(); as p) {<span class="nv-slide__page"><span aria-hidden="true">{{ text() }}</span><span class="nv-visually-hidden">{{ pageLabel()(p, total()) }}</span></span>}`,
})
export class NvSlideFooter {
  /** The deck's name */
  readonly label = input<string>();
  readonly page = input(undefined, { transform: (v: unknown) => (v == null ? undefined : numberAttribute(v)) });
  readonly total = input(undefined, { transform: (v: unknown) => (v == null ? undefined : numberAttribute(v)) });
  /** What screen readers hear for the number. Defaults to “Slide 3 of 12” */
  readonly pageLabel = input<(page: number, total?: number) => string>(injectMessages().slide);
  protected readonly text = computed(() => {
    const page = this.page();
    return page == null ? '' : slidePageText(page, this.total());
  });
}
