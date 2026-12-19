import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Directive,
  ElementRef,
  afterNextRender,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  effect,
  inject,
  input,
  model,
} from '@angular/core';
import { bindMenu, bindPopover, buttonClass, drawerClass, isBackdropClick, type DrawerPlacement } from '@novalumo/ui-core';
import { NvIcon } from './icon.ts';

let nextId = 0;

/** 要素に動きを付け、部品がなくなったら外す（ブラウザーでだけ） */
const bindOnRender = (bind: (el: HTMLElement) => () => void) => {
  const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  const destroyRef = inject(DestroyRef);
  afterNextRender(() => destroyRef.onDestroy(bind(el)));
};

/**
 * メニュー（浮く面）。中に NvMenuItem・NvMenuSeparator。上下キーで項目を移る。
 * id と popover="auto" を付けると、popovertarget のボタンで開くメニューになる
 */
@Directive({
  selector: 'div[nvMenu]',
  host: { role: 'menu', '[attr.aria-label]': 'label()', '[class.nv-menu]': 'true', '[class.nv-glass]': 'glass()' },
})
export class NvMenu {
  readonly label = input.required<string>();
  readonly glass = input(true, { transform: booleanAttribute });

  constructor() {
    bindOnRender(bindMenu);
  }
}

/** ポップオーバー。`<div nvPopover id="help">`。開くボタンに popovertarget="help" を付ける。外を押す・Esc で閉じる */
@Directive({
  selector: 'div[nvPopover]',
  host: { popover: 'auto', '[class.nv-popover]': 'true', '[class.nv-glass]': 'glass()' },
})
export class NvPopover {
  readonly glass = input(true, { transform: booleanAttribute });

  constructor() {
    bindOnRender(bindPopover);
  }
}

@Directive({ selector: 'button[nvMenuItem]', host: { type: 'button', role: 'menuitem', class: 'nv-menu__item' } })
export class NvMenuItem {}

@Directive({ selector: 'div[nvMenuSeparator]', host: { role: 'separator', class: 'nv-menu__sep' } })
export class NvMenuSeparator {}

/** ネイティブの <dialog> を open に合わせて showModal()・close() する。閉じたら open を false に戻す */
const syncDialog = (el: HTMLDialogElement, open: () => boolean) =>
  effect(() => {
    // サーバーでは開け閉めしない（showModal がない）
    if (typeof el.showModal !== 'function') return;
    if (open() && !el.open) el.showModal();
    if (!open() && el.open) el.close();
  });

/**
 * ダイアログ。`<dialog nvDialog [(open)]="open" heading="確認">`。フォーカスの閉じ込めと Esc はブラウザが行う。
 * 下に並べるボタンは `<div nvDialogActions>` に入れる
 */
@Component({
  selector: 'dialog[nvDialog]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.nv-dialog]': 'true',
    '[class.nv-glass]': 'glass()',
    '[attr.role]': 'alert() ? "alertdialog" : null',
    '[attr.aria-labelledby]': 'titleId',
    '(close)': 'open.set(false)',
  },
  template: `<h2 class="nv-dialog__title" [id]="titleId">{{ heading() }}</h2><ng-content />`,
})
export class NvDialog {
  readonly open = model(false);
  readonly heading = input.required<string>();
  readonly glass = input(true, { transform: booleanAttribute });
  /** 取り消せない操作の確認（role="alertdialog"） */
  readonly alert = input(false, { transform: booleanAttribute });
  protected readonly titleId = `nv-dialog-${++nextId}-title`;

  constructor() {
    syncDialog(inject<ElementRef<HTMLDialogElement>>(ElementRef).nativeElement, this.open);
  }
}

/** ダイアログの下に並べるボタン */
@Directive({ selector: 'div[nvDialogActions]', host: { class: 'nv-dialog__actions' } })
export class NvDialogActions {}

/** トースト。置き場所に role="status"（急ぎは role="alert"） */
@Component({
  selector: 'div[nvToast]',
  imports: [NvIcon],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.role]': 'role()', '[class.nv-toast]': 'true', '[class.nv-glass]': 'glass()' },
  template: `@if (icon()) {<svg nvIcon="check"></svg>}<ng-content />`,
})
export class NvToast {
  readonly glass = input(true, { transform: booleanAttribute });
  readonly icon = input(true, { transform: booleanAttribute });
  readonly role = input<'status' | 'alert'>('status');
}

/**
 * ドロワー。`<dialog nvDrawer [(open)]="open" heading="メニュー" placement="start">`。
 * 右上の閉じるボタン・Esc・背景で閉じる
 */
@Component({
  selector: 'dialog[nvDrawer]',
  imports: [NvIcon],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'cls()',
    '[attr.aria-labelledby]': 'titleId',
    '(close)': 'open.set(false)',
    '(click)': 'onClick($event)',
  },
  template: `<div class="nv-drawer__head"><h2 class="nv-drawer__title" [id]="titleId">{{ heading() }}</h2><button type="button" [class]="closeClass" [attr.aria-label]="closeLabel()" (click)="el.close()"><svg nvIcon="close"></svg></button></div><div class="nv-drawer__body"><ng-content /></div>`,
})
export class NvDrawer {
  readonly open = model(false);
  readonly heading = input.required<string>();
  /** end（右から、既定）・start（左から）・bottom（下から）・full（全画面メニュー） */
  readonly placement = input<DrawerPlacement>('end');
  readonly glass = input(true, { transform: booleanAttribute });
  /** 閉じるボタンの読み上げ名 */
  readonly closeLabel = input('閉じる');
  protected readonly el = inject<ElementRef<HTMLDialogElement>>(ElementRef).nativeElement;
  protected readonly titleId = `nv-drawer-${++nextId}-title`;
  protected readonly closeClass = buttonClass({ variant: 'ghost', iconOnly: true });
  protected readonly cls = computed(() => drawerClass(this.placement(), this.glass()));

  constructor() {
    syncDialog(this.el, this.open);
  }

  protected onClick(e: MouseEvent): void {
    if (isBackdropClick(this.el, e)) this.el.close();
  }
}
