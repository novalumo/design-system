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

/** 色面のカード。`<article nvCard tone="sky">`。arrow で右下に丸い矢印（カード全体をリンクにするとき） */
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
  /** true・''（属性だけ）で地に合う矢印、または矢印の種類 */
  readonly arrow = input<boolean | ArrowVariant | 'true'>(false);
  protected readonly cls = computed(() => cardClass(this.tone()));
  protected readonly arrowVariant = computed<ArrowVariant | '' | null>(() => {
    const a = this.arrow();
    if (a === false) return null;
    if (a === true || a === '' || a === 'true') return this.tone() === 'ink' ? '' : 'ink';
    return a;
  });
}

/** カードの見出し。href を渡すとカード全体がこのリンクになる */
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

/** 日付・タグなどの小さな情報の並び */
@Directive({ selector: '[nvMeta]', host: { class: 'nv-meta' } })
export class NvMeta {}

/** お知らせの帯。1 行で「点・ことば・リンク」 */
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
  /** 右端のリンクの文言 */
  readonly more = input(injectMessages().more);
}

/** アラート: 操作の結果や注意。種類は色・アイコン・見出しで伝える */
@Component({
  selector: 'div[nvAlert]',
  imports: [NvIcon],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()', '[attr.role]': 'role() ?? defaultRole()' },
  template: `<svg [nvIcon]="icon()"></svg><p class="nv-alert__title">{{ heading() }}</p><span><ng-content /></span>`,
})
export class NvAlert {
  readonly variant = input<AlertVariant>('info');
  /** 見出し */
  readonly heading = input.required<string>();
  /** 既定は種類に合わせる（成功は status、失敗は alert、ほかは note） */
  readonly role = input<string>();
  protected readonly cls = computed(() => alertClass(this.variant()));
  protected readonly defaultRole = computed(() => alertRole(this.variant()));
  protected readonly icon = computed(() => alertIcon[this.variant()]);
}
