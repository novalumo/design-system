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

/** 本文: 中の素の HTML（見出し・段落・リスト・引用・コード・表・画像）を組む。`<div nvProse size="lg">…</div>`。size="lg" は記事向け（18px） */
@Directive({ selector: '[nvProse]', host: { class: 'nv-prose', '[class.nv-prose--lg]': "size() === 'lg'" } })
export class NvProse {
  readonly size = input<'md' | 'lg'>('md');
}

/**
 * 目次: ページ内の見出しへのリンク。`<nav nvToc label="目次" heading="Contents" [items]="headings"></nav>`。
 * いまの見出しはスクロールに合わせて aria-current で示す。中身は core が描く。collapsible は開け閉めできる形
 */
@Directive({ selector: 'nav[nvToc]', host: { class: 'nv-toc', '[attr.aria-label]': 'label()' } })
export class NvToc {
  readonly items = input.required<TocItem[]>();
  readonly label = input.required<string>();
  /** 目に見える題（HTML の title 属性と重なるので heading） */
  readonly heading = input<string>();
  readonly collapsible = input(false, { transform: booleanAttribute });
  /** collapsible のとき最初に開いておく */
  readonly open = input(true, { transform: booleanAttribute });

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const renderer = inject(Renderer2);
    // テンプレートの [innerHTML] はサニタイザーが属性を落とすので Renderer で入れる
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

/** ページの見出し: ラベル（点＋ことば）・h1・補足文。`<header nvPageHeader eyebrow="会社情報" heading="Company" lead="…"></header>`。中身は補足のあと（検索欄など） */
@Component({
  selector: 'header[nvPageHeader]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-page-header' },
  template: `@if (eyebrow() != null) {<span class="nv-tag"><span [class]="dot()" aria-hidden="true"></span>{{ eyebrow() }}</span>}<h1 class="nv-heading nv-page-header__title">{{ heading() }}</h1>@if (lead() != null) {<p class="nv-page-header__lead">{{ lead() }}</p>}<ng-content />`,
})
export class NvPageHeader {
  /** 見出し（HTML の title 属性と重なるので heading） */
  readonly heading = input.required<string>();
  readonly eyebrow = input<string>();
  /** ラベルの点の色 */
  readonly tone = input<DotTone>('mint');
  readonly lead = input<string>();
  protected readonly dot = computed(() => dotClass(this.tone()));
}

/** セクションの見出し: 見出し・補足文。`<div nvSectionHeader heading="新着" lead="…"><a nvButton …>すべて</a></div>`。中身は右に寄せる操作 */
@Component({
  selector: 'div[nvSectionHeader]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-section-header' },
  template: `<div class="nv-section-header__text">@if (level() === 3) {<h3 class="nv-heading nv-section-header__title">{{ heading() }}</h3>} @else {<h2 class="nv-heading nv-section-header__title">{{ heading() }}</h2>}@if (lead() != null) {<p class="nv-section-header__lead">{{ lead() }}</p>}</div><ng-content />`,
})
export class NvSectionHeader {
  readonly heading = input.required<string>();
  /** 見出しの段。既定は 2 */
  readonly level = input<2 | 3>(2);
  readonly lead = input<string>();
}

/** 項目と内容の一覧（会社概要・募集要項など）。中は `<div nvDescriptionItem term="資本金">100 万円</div>` */
@Directive({ selector: 'dl[nvDescriptionList]', host: { class: 'nv-dl' } })
export class NvDescriptionList {}

/** 一覧の 1 行。term が項目、中身が内容 */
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
