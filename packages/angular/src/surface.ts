import { ChangeDetectionStrategy, Component, Directive, ViewEncapsulation, computed, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import {
  alertClass,
  alertIcon,
  alertRole,
  cardClass,
  type AlertVariant,
  type ArrowVariant,
  type CardTone,
  type DotTone,
} from '@novalumo/ui-core';
import { NvArrow, NvIcon } from './icon.ts';
import { injectMessages } from './locale.ts';
import { NvDot } from './marks.ts';

/** Colour-surface card. `<article nvCard tone="sky">`. arrow adds a round arrow at the bottom right (when the whole card is a link) */
@Component({
  selector: 'article[nvCard], section[nvCard], div[nvCard], li[nvCard]',
  imports: [NvArrow],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()' },
  template: `<ng-content />@if (arrowVariant() !== null) {<span [nvArrow]="arrowVariant()!"></span>}`,
})
export class NvCard {
  readonly tone = input<CardTone>('');
  /** true or '' (attribute only) for an arrow that suits the background, or an arrow variant */
  readonly arrow = input<boolean | ArrowVariant | 'true'>(false);
  protected readonly cls = computed(() => cardClass(this.tone()));
  protected readonly arrowVariant = computed<ArrowVariant | '' | null>(() => {
    const a = this.arrow();
    if (a === false) return null;
    if (a === true || a === '' || a === 'true') return this.tone() === 'ink' ? '' : 'ink';
    return a;
  });
}

/** Card heading. With href, the whole card becomes this link */
@Component({
  selector: 'h2[nvCardTitle], h3[nvCardTitle], h4[nvCardTitle]',
  imports: [NgTemplateOutlet],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-card__title' },
  template: `<ng-template #content><ng-content /></ng-template>@if (href()) {<a class="nv-card__link" [href]="href()" ><ng-container [ngTemplateOutlet]="content" /></a>} @else {<ng-container [ngTemplateOutlet]="content" />}`,
})
export class NvCardTitle {
  readonly href = input<string>();
}

@Directive({ selector: 'p[nvCardText]', host: { class: 'nv-card__text' } })
export class NvCardText {}

@Directive({ selector: 'div[nvCardMedia]', host: { class: 'nv-card__media' } })
export class NvCardMedia {}

/** A row of small details such as date and tags */
@Directive({ selector: '[nvMeta]', host: { class: 'nv-meta' } })
export class NvMeta {}

/** Notice band: a dot, words and a link on one line */
@Component({
  selector: 'a[nvNotice]',
  imports: [NvDot],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-notice' },
  template: `<span [nvDot]="tone()"></span><span><ng-content /></span><span class="nv-notice__more">{{ more() }}</span>`,
})
export class NvNotice {
  readonly tone = input<DotTone>('');
  /** Text of the link at the right end */
  readonly more = input(injectMessages().more);
}

/** Alert: the result of an action, or a caution. The variant is conveyed by colour, icon and heading */
@Component({
  selector: 'div[nvAlert]',
  imports: [NvIcon],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()', '[attr.role]': 'role() ?? defaultRole()' },
  template: `<svg [nvIcon]="icon()"></svg>@if (heading() != null) {<p class="nv-alert__title">{{ heading() }}</p>}<span><ng-content /></span>`,
})
export class NvAlert {
  readonly variant = input<AlertVariant>('info');
  /** Heading. Leave it out when one sentence (content) says it all */
  readonly heading = input<string>();
  /** Defaults by variant (status for success, alert for errors, note otherwise) */
  readonly role = input<string>();
  protected readonly cls = computed(() => alertClass(this.variant()));
  protected readonly defaultRole = computed(() => alertRole(this.variant()));
  protected readonly icon = computed(() => alertIcon[this.variant()]);
}
