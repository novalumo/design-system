import { ChangeDetectionStrategy, Component, Directive, ViewEncapsulation, booleanAttribute, computed, input } from '@angular/core';
import {
  ctaClass,
  dotClass,
  featureIconClass,
  heroClass,
  type CtaTone,
  type DotTone,
  type FeatureTone,
  type HeroAlign,
  type IconName,
} from '@novalumo/ui-core';
import { NvIcon } from './icon.ts';

/**
 * ヒーロー: ラベル（点＋ことば）・h1・補足文。中身はそのあとに横に並ぶボタン。
 * `<section nvHero eyebrow="Novalumo" heading="…" lead="…"><a nvButton href="/contact">相談する</a></section>`。
 * 見出しの一部を強めるときは heading を省き、`<ng-container ngProjectAs="[nvHeroTitle]">…<span class="nv-gradient-mark">…</span></ng-container>` を入れる
 */
@Component({
  selector: 'section[nvHero]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()' },
  template: `<div class="nv-hero__text">@if (eyebrow() != null) {<span class="nv-tag"><span [class]="dot()" aria-hidden="true"></span>{{ eyebrow() }}</span>}<h1 class="nv-heading nv-hero__title">{{ heading() }}<ng-content select="[nvHeroTitle]" /></h1>@if (lead() != null) {<p class="nv-hero__lead">{{ lead() }}</p>}</div><ng-content />`,
})
export class NvHero {
  /** 見出し（HTML の title 属性と重なるので heading） */
  readonly heading = input<string>();
  readonly eyebrow = input<string>();
  /** ラベルの点の色 */
  readonly tone = input<DotTone>('mint');
  readonly lead = input<string>();
  readonly align = input<HeroAlign>('start');
  /** まるとドットの飾りを付ける */
  readonly decor = input(false, { transform: booleanAttribute });
  protected readonly cls = computed(() => heroClass({ align: this.align(), decor: this.decor() }));
  protected readonly dot = computed(() => dotClass(this.tone()));
}

/** CTA の帯: 見出し・補足文。中身は右（狭い幅では下）に置くボタン。`<section nvCta heading="ご相談はこちら" lead="…"><a nvButton href="/contact">お問い合わせ</a></section>` */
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
  /** 見出しの段。既定は 2 */
  readonly level = input<2 | 3>(2);
  /** 帯の地。省くとブランドのグラデーション */
  readonly tone = input<CtaTone>('');
  protected readonly cls = computed(() => ctaClass(this.tone()));
}

/** 特長: 丸いアイコン・見出し・説明（中身）。`<div nvFeature heading="設計" icon="check">…</div>`。中に置いた `<svg>` はアイコンの代わりになる */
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
  /** アイコンの丸の色。省くとブランドのグラデーション */
  readonly tone = input<FeatureTone>('');
  /** 見出しの段。既定は 3 */
  readonly level = input<2 | 3 | 4>(3);
  protected readonly iconCls = computed(() => featureIconClass(this.tone()));
}

/** 特長を並べる。置いた場所の幅に合わせて列の数が変わる。`<div nvFeatureGrid>` */
@Directive({ selector: 'div[nvFeatureGrid]', host: { class: 'nv-feature-grid' } })
export class NvFeatureGrid {}

/** フォーム: 中に入力欄を縦に積む。`<form nvForm>` */
@Directive({ selector: 'form[nvForm]', host: { class: 'nv-form' } })
export class NvForm {}

/** フォームの 1 行に入力欄を横に並べる（置いた場所が 32rem 以上のとき）。`<div nvFormRow>` */
@Directive({ selector: 'div[nvFormRow]', host: { class: 'nv-form__row' } })
export class NvFormRow {}

/** フォームの送信ボタンなど。`<div nvFormActions>` */
@Directive({ selector: 'div[nvFormActions]', host: { class: 'nv-form__actions' } })
export class NvFormActions {}
