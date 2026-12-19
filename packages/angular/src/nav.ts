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

/** ナビ。`<nav nvNavbar>`。中に NvNavbarBrand・NvNavbarLinks・NvNavbarActions を置く */
@Directive({
  selector: 'nav[nvNavbar]',
  host: { '[attr.aria-label]': 'label()', '[class]': 'cls()' },
})
export class NvNavbar {
  /** ナビの名前（aria-label）。既定は「メイン」 */
  readonly label = input(injectMessages().main);
  /** floating（浮いた pill、既定）・bar（画面幅の帯）・plain（面なし） */
  readonly variant = input<NavbarVariant>('floating');
  /** リンクを真ん中に置く */
  readonly center = input(false, { transform: booleanAttribute });
  /** すりガラスにする（省くと variant に合わせる） */
  readonly glass = input<boolean | undefined, unknown>(undefined, {
    transform: (v: unknown) => (v == null ? undefined : booleanAttribute(v)),
  });
  protected readonly cls = computed(() => navbarClass({ variant: this.variant(), center: this.center(), glass: this.glass() }));
}

/** ナビの左端のロゴ・サイト名 */
@Directive({ selector: 'a[nvNavbarBrand]', host: { class: 'nv-navbar__brand' } })
export class NvNavbarBrand {}

/** ナビの右端のボタン類 */
@Directive({ selector: 'div[nvNavbarActions]', host: { class: 'nv-navbar__actions' } })
export class NvNavbarActions {}

/** ナビのリンクの並び。中は `<li><a nvNavbarLink></a></li>` */
@Directive({ selector: 'ul[nvNavbarLinks]', host: { class: 'nv-navbar__links' } })
export class NvNavbarLinks {}

/** ナビのリンク。current でいまのページ（RouterLinkActive の ariaCurrentWhenActive も使える） */
@Directive({
  selector: 'a[nvNavbarLink]',
  host: { class: 'nv-navbar__link', '[attr.aria-current]': 'current() ? "page" : null' },
})
export class NvNavbarLink {
  readonly current = input(false, { transform: booleanAttribute });
}

/** ナビのドロップダウン（NvNavbarLinks の中に `<li nvNavbarDropdown label="製品">`）。外を押す・Esc で閉じる */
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
  /** ナビの幅いっぱいのメガメニューにする */
  readonly mega = input(false, { transform: booleanAttribute });
  private readonly details = viewChild.required<ElementRef<HTMLDetailsElement>>('details');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => destroyRef.onDestroy(bindDropdown(this.details().nativeElement)));
  }
}

/** リンクのまとまり（見出し + `<li><a nvLinkGroupItem></a></li>` の並び） */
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

/** NvLinkGroup の 1 行。description は下に小さく添える説明 */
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

/** SNS のアイコンの並び。中は `<li><a nvSocialLink network="github"></a></li>` */
@Directive({ selector: 'ul[nvSocialLinks]', host: { class: 'nv-social', '[attr.aria-label]': 'label()' } })
export class NvSocialLinks {
  readonly label = input(injectMessages().social);
}

/** SNS のアイコンのリンク。label を省くとサービス名を読み上げる */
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

/** フッター。中に NvFooterBrand・NvFooterNav・NvFooterBottom を置く */
@Directive({
  selector: 'footer[nvFooter]',
  host: { '[class]': 'cls()', '[attr.data-theme]': 'theme()' },
})
export class NvFooter {
  /** columns（ブランド + 列、既定）・simple（1 段）・centered（中央ぞろえ） */
  readonly variant = input<FooterVariant>('columns');
  /** ''（上に細い線）・muted（淡い色面）・ink（濃い面） */
  readonly tone = input<FooterTone>('');
  protected readonly cls = computed(() => footerClass(this.variant(), this.tone()));
  protected readonly theme = computed(() => footerTheme(this.tone()) ?? null);
}

/** フッターのロゴ・説明・SNS */
@Directive({ selector: 'div[nvFooterBrand]', host: { class: 'nv-footer__brand' } })
export class NvFooterBrand {}

/** フッターのリンクの列（NvLinkGroup を並べる） */
@Directive({ selector: 'nav[nvFooterNav]', host: { class: 'nv-footer__nav', '[attr.aria-label]': 'label()' } })
export class NvFooterNav {
  readonly label = input(injectMessages().footer);
}

/** フッターの下の段（著作権など） */
@Directive({ selector: 'div[nvFooterBottom]', host: { class: 'nv-footer__bottom' } })
export class NvFooterBottom {}

export type TabItem = { value: string; label: string; disabled?: boolean; controls?: string };

/** タブ（セグメント）。`<div nvTabs label="期間" [items]="items" [(value)]="range">`。クリックと左右・Home・End キーで選ぶ */
@Component({
  selector: 'div[nvTabs]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'tablist', class: 'nv-tabs', '[attr.aria-label]': 'label()' },
  template: `@for (item of items(); track item.value; let i = $index) {<button #tab type="button" role="tab" class="nv-tab" [attr.aria-selected]="item.value === current() ? 'true' : 'false'" [attr.aria-controls]="item.controls ?? null" [attr.tabindex]="item.value === current() ? 0 : -1" [disabled]="item.disabled ?? false" (click)="select(i)" (keydown)="onKeyDown($event, i)" >{{ item.label }}</button>}`,
})
export class NvTabs {
  readonly items = input.required<TabItem[]>();
  /** タブの並びの名前 */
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

/** パンくず。`<nav nvBreadcrumb [items]="items">`。最後の項目がいまのページ */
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

/** ページ送り。`<nav nvPagination [current]="6" [total]="12" [href]="toHref">`。間は「…」にまとめる */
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
  /** ページ番号からリンク先を作る */
  readonly href = input.required<(page: number) => string>();
  readonly label = input(injectMessages().pagination);
  /** 読み上げ用の「n ページ」 */
  readonly pageLabel = input<(page: number) => string>(injectMessages().page);
  /** 両端に「前へ」「次へ」の丸い矢印を出す。端のページでは薄くして押せなくする */
  readonly prevNext = input(false, { transform: booleanAttribute });
  readonly prevLabel = input(injectMessages().prevPage);
  readonly nextLabel = input(injectMessages().nextPage);
  protected readonly items = computed(() => paginationItems(this.current(), this.total()));
  protected readonly steps = computed(() => paginationSteps(this.current(), this.total()));
}

export type StepItem = { title: string; description?: string };

/** 手順。`<ol nvSteps [items]="items" [current]="2">`。済んだ手順は墨、いまの手順はグラデーションで塗る */
@Component({
  selector: 'ol[nvSteps]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-steps' },
  template: `@for (item of items(); track $index; let i = $index) {<li [attr.data-done]="state(i) === 'done' ? '' : null" [attr.aria-current]="state(i) === 'current' ? 'step' : null"><span ><strong>{{ item.title }}</strong>@if (item.description != null) {<br />{{ item.description }}}</span></li>}`,
})
export class NvSteps {
  readonly items = input.required<StepItem[]>();
  /** いまの手順（1 から） */
  readonly current = input.required({ transform: numberAttribute });
  protected state(i: number) {
    return stepState(i, this.current());
  }
}

/** 一覧。中は `<li><a nvListItem></a></li>` */
@Directive({ selector: 'ul[nvList]', host: { class: 'nv-list' } })
export class NvList {}

/** 一覧の行（行全体がリンク。右に丸い矢印） */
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
  /** 上に出す日付やタグ */
  readonly meta = input<string>();
}

/** タイムライン。中は `<li nvTimelineItem>` */
@Directive({ selector: 'ol[nvTimeline]', host: { class: 'nv-timeline' } })
export class NvTimeline {}

/** タイムラインの 1 件。`<li nvTimelineItem heading="公開" time="2026.12.19" datetime="2026-12-19" tone="mint">本文</li>` */
@Component({
  selector: 'li[nvTimelineItem]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-timeline__item' },
  template: `<span [class]="dot()" aria-hidden="true"></span>@if (time() != null) {<time class="nv-meta" [attr.datetime]="datetime()">{{ time() }}</time>}<p class="nv-timeline__title">{{ heading() }}</p><div class="nv-timeline__body"><ng-content /></div>`,
})
export class NvTimelineItem {
  readonly heading = input.required<string>();
  /** 見せる日時（例: 2026.12.19） */
  readonly time = input<string>();
  /** time 要素の datetime（例: 2026-12-19） */
  readonly datetime = input<string>();
  readonly tone = input<DotTone>('');
  protected readonly dot = computed(() => dotClass(this.tone()));
}

/** 開閉。`<details nvAccordion summary="質問">答え</details>`。<details> と <summary> だけで動く */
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
