import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Directive,
  ElementRef,
  HostAttributeToken,
  Renderer2,
  ViewEncapsulation,
  afterNextRender,
  booleanAttribute,
  computed,
  inject,
  effect,
  untracked,
  input,
  model,
  numberAttribute,
} from '@angular/core';
import {
  bindCalendar,
  bindToolbar,
  bindTree,
  calendarHTML,
  setTreeValue,
  treeHTML,
  type TreeNode,
  bindTooltip,
  clampPercent,
  sliderPercent,
  syncSlider,
  type IconName,
} from '@novalumo/ui-core';
import { NvIcon } from './icon.ts';
import { injectMessages } from './locale.ts';

/** ツールバー: 操作ボタンの帯。`<div nvToolbar label="書式"><button nvButton variant="ghost">…</button><div nvToolbarSeparator></div></div>`。中は左右・Home・End で移る */
@Directive({ selector: 'div[nvToolbar]', host: { role: 'toolbar', class: 'nv-toolbar', '[attr.aria-label]': 'label()' } })
export class NvToolbar {
  readonly label = input.required<string>();

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => destroyRef.onDestroy(bindToolbar(el)));
  }
}

/** ツールバーの区切り */
@Directive({ selector: 'div[nvToolbarSeparator]', host: { role: 'separator', 'aria-orientation': 'vertical', class: 'nv-toolbar__sep' } })
export class NvToolbarSeparator {}

/**
 * ツリー: 入れ子の一覧から 1 つを選ぶ。`<div nvTree label="ファイル" [items]="items" [(value)]="path"></div>`。
 * 上下で移り、右で開く・左で閉じる。子を持つ項目は開け閉めだけ。中身は core が描き、value が変わっても描き直さずに合わせる
 */
@Directive({
  selector: 'div[nvTree]',
  host: {
    role: 'tree',
    class: 'nv-tree',
    '[attr.aria-label]': 'label()',
    '[attr.data-nv-value]': 'value() ?? null',
    '(nv-change)': 'value.set($any($event).detail.value)',
  },
})
export class NvTree {
  readonly items = input.required<TreeNode[]>();
  readonly label = input.required<string>();
  /** 選んでいる項目の value */
  readonly value = model<string>();

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const renderer = inject(Renderer2);
    // 開け閉めを保つため、描き直すのは items が変わったときだけ。テンプレートの [innerHTML] はサニタイザーが属性を落とすので Renderer で入れる
    effect(() => {
      const items = this.items();
      renderer.setProperty(el, 'innerHTML', treeHTML(items, untracked(this.value)));
    });
    effect(() => setTreeValue(el, this.value()));
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => destroyRef.onDestroy(bindTree(el)));
  }
}

/** 絞り込みのチップ（切り替えボタン）。selected で aria-pressed を付ける */
@Directive({
  selector: 'button[nvChip]',
  host: { type: 'button', class: 'nv-chip', '[attr.aria-pressed]': 'selected() === undefined ? null : selected() ? "true" : "false"' },
})
export class NvChip {
  readonly selected = input<boolean | undefined, unknown>(undefined, {
    transform: (v: unknown) => (v == null ? undefined : booleanAttribute(v)),
  });
}

/** チップの並び */
@Directive({ selector: 'div[nvChipGroup]', host: { role: 'group', class: 'nv-chips', '[attr.aria-label]': 'label()' } })
export class NvChipGroup {
  readonly label = input.required<string>();
}

/** 進み具合の線。value（0〜100）を省くと流れる帯 */
@Directive({
  selector: 'div[nvProgress]',
  host: {
    role: 'progressbar',
    class: 'nv-progress',
    '[class.nv-progress--indeterminate]': 'v() === null',
    '[attr.aria-label]': 'label()',
    '[attr.aria-valuemin]': 'v() === null ? null : 0',
    '[attr.aria-valuemax]': 'v() === null ? null : 100',
    '[attr.aria-valuenow]': 'v()',
    '[style.--value]': 'v()',
  },
})
export class NvProgress {
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: (v: unknown) => (v == null ? undefined : numberAttribute(v)),
  });
  readonly label = input.required<string>();
  protected readonly v = computed(() => {
    const value = this.value();
    return value === undefined ? null : clampPercent(value);
  });
}

/** くるくる（読み込み中） */
@Component({
  selector: 'span[nvSpinner]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'status', class: 'nv-spinner' },
  template: `<span class="nv-visually-hidden">{{ label() }}</span>`,
})
export class NvSpinner {
  readonly label = input(injectMessages().loading);
}

/** スライダー。`<input type="range" nvSlider min="0" max="100" value="30" aria-label="音量">`。塗りを値に合わせる */
@Directive({
  selector: 'input[type=range][nvSlider]',
  host: { class: 'nv-slider', '[style.--_pct]': 'pct()', '(input)': 'sync()' },
})
export class NvSlider {
  readonly value = input(50, { transform: numberAttribute });
  readonly min = input(0, { transform: numberAttribute });
  readonly max = input(100, { transform: numberAttribute });
  private readonly el = inject<ElementRef<HTMLInputElement>>(ElementRef).nativeElement;
  protected readonly pct = computed(() => `${sliderPercent(this.value(), this.min(), this.max())}%`);

  protected sync(): void {
    syncSlider(this.el);
  }
}

/** ツールチップ。`<span nvTooltip tipId="tip" text="コピー"><button aria-describedby="tip">`。Esc で隠せる */
@Component({
  selector: 'span[nvTooltip]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-tooltip' },
  template: `<ng-content /><span role="tooltip" [id]="tipId()" class="nv-tooltip__bubble">{{ text() }}</span>`,
})
export class NvTooltip {
  /** 吹き出しの id。中のボタンの aria-describedby に同じ値を渡す */
  readonly tipId = input.required<string>();
  readonly text = input.required<string>();

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => destroyRef.onDestroy(bindTooltip(el)));
  }
}

/** 区切り線。`<hr nvDivider>`、真ん中に文字を置くなら `<div nvDivider>または</div>` */
@Component({
  selector: 'hr[nvDivider], div[nvDivider]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.role]': 'labelled ? "separator" : null', '[class.nv-divider]': 'true', '[class.nv-divider--label]': 'labelled' },
  template: `@if (labelled) {<span><ng-content /></span>}`,
})
export class NvDivider {
  protected readonly labelled = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.tagName.toLowerCase() === 'div';
}

/** FAB（画面でいちばん大事な操作）。extended で文字も見せる */
@Component({
  selector: 'button[nvFab], a[nvFab]',
  imports: [NvIcon],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.nv-fab]': 'true',
    '[class.nv-fab--extended]': 'extended()',
    '[attr.type]': 'isButton ? "button" : null',
    '[attr.aria-label]': 'extended() ? null : label()',
  },
  template: `<ng-content select="svg"><svg [nvIcon]="icon()"></svg></ng-content>@if (extended()) {<span>{{ label() }}</span>}`,
})
export class NvFab {
  readonly label = input.required<string>();
  readonly icon = input<IconName>('plus');
  readonly extended = input(false, { transform: booleanAttribute });
  protected readonly isButton = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.tagName.toLowerCase() === 'button';
}

/** 検索欄（虫めがね付き）。`<div nvSearch><input type="search" nvInput aria-label="記事を検索"></div>` */
@Component({
  selector: 'div[nvSearch]',
  imports: [NvIcon],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-search' },
  template: `<svg nvIcon="search"></svg><ng-content />`,
})
export class NvSearch {}

let calendarId = 0;

/**
 * カレンダー: 月の表から日を選ぶ。`<div nvCalendar [(value)]="date"></div>`。
 * 中身は core が作る HTML で、月を送るときも core が描き直す
 */
@Directive({
  selector: 'div[nvCalendar]',
  host: {
    class: 'nv-calendar',
    role: 'group',
    '[attr.id]': 'cid',
    '[attr.aria-label]': 'label()',
    '[attr.data-nv-value]': 'value() ?? null',
    '[attr.data-nv-month]': 'month() ?? null',
    '[attr.data-nv-min]': 'min() ?? null',
    '[attr.data-nv-max]': 'max() ?? null',
    '[attr.data-nv-today]': 'today() ?? null',
    '[attr.data-nv-prev-label]': 'prevLabel() ?? null',
    '[attr.data-nv-next-label]': 'nextLabel() ?? null',
    '[attr.data-nv-locale]': 'locale',
    '(nv-change)': 'value.set($any($event).detail.value)',
  },
})
export class NvCalendar {
  /** 選んでいる日（YYYY-MM-DD） */
  readonly value = model<string>();
  /** 最初に出す月（YYYY-MM） */
  readonly month = input<string>();
  readonly min = input<string>();
  readonly max = input<string>();
  /** 今日（YYYY-MM-DD）。省くと端末の今日 */
  readonly today = input<string>();
  readonly label = input(injectMessages().date);
  protected readonly locale = injectMessages().locale;
  readonly prevLabel = input<string>();
  readonly nextLabel = input<string>();
  protected readonly cid = inject(new HostAttributeToken('id'), { optional: true }) ?? `nv-calendar-${++calendarId}`;

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const renderer = inject(Renderer2);
    // 中身は日付と渡したラベルだけから作る HTML。テンプレートの [innerHTML] はサニタイザーが data- 属性を落とすので、Renderer で入れる
    effect(() => {
      const html = calendarHTML({
        id: this.cid,
        value: this.value(),
        month: this.month(),
        min: this.min(),
        max: this.max(),
        today: this.today(),
        prevLabel: this.prevLabel(),
        nextLabel: this.nextLabel(),
        locale: this.locale,
      });
      renderer.setProperty(el, 'innerHTML', html);
    });
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => destroyRef.onDestroy(bindCalendar(el)));
  }
}
