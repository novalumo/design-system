import { ChangeDetectionStrategy, Component, Directive, ViewEncapsulation, booleanAttribute, computed, input } from '@angular/core';
import {
  bandClass,
  ctaClass,
  dotClass,
  featureGridClass,
  featureIconClass,
  heroClass,
  mediaClass,
  splitClass,
  type BandTone,
  type CtaTone,
  type DotTone,
  type FeatureTone,
  type HeroAlign,
  type IconName,
  type MediaRatio,
} from '@novalumo/ui-core';
import { NvIcon } from './icon.ts';

/**
 * Hero: label (dot plus words), h1 and lead. The content is the buttons that follow, side by side.
 * `<section nvHero eyebrow="Novalumo" heading="…" lead="…"><a nvButton href="/contact">Contact us</a></section>`.
 * To emphasise part of the heading, omit heading and add `<ng-container ngProjectAs="[nvHeroTitle]">…<span class="nv-gradient-mark">…</span></ng-container>`
 */
@Component({
  selector: 'section[nvHero]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()' },
  template: `<div class="nv-hero__text">@if (eyebrow() != null) {<span class="nv-tag"><span [class]="dot()" aria-hidden="true"></span>{{ eyebrow() }}</span>}<h1 class="nv-heading nv-hero__title">{{ heading() }}<ng-content select="[nvHeroTitle]" /></h1>@if (lead() != null) {<p class="nv-hero__lead">{{ lead() }}</p>}</div><ng-content />`,
})
export class NvHero {
  /** Heading (named heading because title clashes with the HTML attribute) */
  readonly heading = input<string>();
  readonly eyebrow = input<string>();
  /** Colour of the label's dot */
  readonly tone = input<DotTone>('mint');
  readonly lead = input<string>();
  readonly align = input<HeroAlign>('start');
  /** Adds the circle-and-dot decoration */
  readonly decor = input(false, { transform: booleanAttribute });
  /** The image (in a .nv-hero__media child) fills the hero edge to edge; add data-theme="dark" */
  readonly cover = input(false, { transform: booleanAttribute });
  protected readonly cls = computed(() => heroClass({ align: this.align(), decor: this.decor(), cover: this.cover() }));
  protected readonly dot = computed(() => dotClass(this.tone()));
}

/** CTA band: heading and lead. The content is buttons on the right (below when narrow). `<section nvCta heading="Talk to us" lead="…"><a nvButton href="/contact">Contact</a></section>` */
@Component({
  selector: 'section[nvCta]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()' },
  template: `<div class="nv-cta__text">@if (level() === 3) {<h3 class="nv-heading nv-cta__title">{{ heading() }}</h3>} @else {<h2 class="nv-heading nv-cta__title">{{ heading() }}</h2>}@if (lead() != null) {<p class="nv-cta__lead">{{ lead() }}</p>}</div><ng-content />`,
})
export class NvCta {
  readonly heading = input.required<string>();
  readonly lead = input<string>();
  /** Heading level. Defaults to 2 */
  readonly level = input<2 | 3>(2);
  /** Band background. Defaults to the brand gradient */
  readonly tone = input<CtaTone>('');
  protected readonly cls = computed(() => ctaClass(this.tone()));
}

/** Feature: a round icon, heading and description (content). `<div nvFeature heading="Design" icon="check">…</div>`. An `<svg>` inside replaces the icon */
@Component({
  selector: 'div[nvFeature]',
  imports: [NvIcon],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-feature' },
  template: `<span [class]="iconCls()"><ng-content select="svg"><svg [nvIcon]="icon()"></svg></ng-content></span>@switch (level()) {@case (2) {<h2 class="nv-heading nv-feature__title">{{ heading() }}</h2>} @case (4) {<h4 class="nv-heading nv-feature__title">{{ heading() }}</h4>} @default {<h3 class="nv-heading nv-feature__title">{{ heading() }}</h3>}}<div class="nv-feature__text"><ng-content /></div>`,
})
export class NvFeature {
  readonly heading = input.required<string>();
  readonly icon = input<IconName>('check');
  /** Colour of the icon circle. Defaults to the brand gradient */
  readonly tone = input<FeatureTone>('');
  /** Heading level. Defaults to 3 */
  readonly level = input<2 | 3 | 4>(3);
  protected readonly iconCls = computed(() => featureIconClass(this.tone()));
}

/** Lists features; the number of columns follows the container width. `<div nvFeatureGrid divided>` separates them with hairlines */
@Directive({ selector: 'div[nvFeatureGrid]', host: { '[class]': 'cls()' } })
export class NvFeatureGrid {
  readonly divided = input(false, { transform: booleanAttribute });
  protected readonly cls = computed(() => featureGridClass(this.divided()));
}

/** Band: a rounded block of colour that sets a section apart. `<section nvBand tone="ink">`; ink is dark and switches the components inside to their dark look */
@Directive({ selector: 'section[nvBand]', host: { '[class]': 'cls()', '[attr.data-theme]': "tone() === 'ink' ? 'dark' : null" } })
export class NvBand {
  readonly tone = input<BandTone>('muted');
  /** Run edge to edge with the content aligned to the page width (place it outside the page container) */
  readonly bleed = input(false, { transform: booleanAttribute });
  protected readonly cls = computed(() => bandClass(this.tone(), this.bleed()));
}

/** Split: two children side by side (text and media), stacked when narrow. `<div nvSplit reverse>` puts the second child on the left */
@Component({
  selector: 'div[nvSplit]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()' },
  template: `<div class="nv-split__inner"><ng-content /></div>`,
})
export class NvSplit {
  readonly reverse = input(false, { transform: booleanAttribute });
  protected readonly cls = computed(() => splitClass(this.reverse()));
}

/** Media: a frame for an image or video. `<div nvMedia ratio="circle" decor><img …></div>` */
@Directive({ selector: 'div[nvMedia]', host: { '[class]': 'cls()' } })
export class NvMedia {
  readonly ratio = input<MediaRatio>('wide');
  readonly decor = input(false, { transform: booleanAttribute });
  protected readonly cls = computed(() => mediaClass({ ratio: this.ratio(), decor: this.decor() }));
}

/** Form: stacks inputs. `<form nvForm>` */
@Directive({ selector: 'form[nvForm]', host: { class: 'nv-form' } })
export class NvForm {}

/** Puts inputs side by side in one form row (when the container is 32rem or wider). `<div nvFormRow>` */
@Directive({ selector: 'div[nvFormRow]', host: { class: 'nv-form__row' } })
export class NvFormRow {}

/** The form's submit button and so on. `<div nvFormActions>` */
@Directive({ selector: 'div[nvFormActions]', host: { class: 'nv-form__actions' } })
export class NvFormActions {}
