import { DestroyRef, Directive, ElementRef, Renderer2, afterNextRender, booleanAttribute, effect, inject, input } from '@angular/core';
import { bindToc, tocHTML, type TocItem } from '@novalumo/ui-core';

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
