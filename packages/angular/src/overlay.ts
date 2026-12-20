import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Directive,
  ElementRef,
  HostAttributeToken,
  Renderer2,
  afterNextRender,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  effect,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import {
  bindCommand,
  bindMenu,
  bindPopover,
  buttonClass,
  commandHTML,
  drawerClass,
  isBackdropClick,
  type CommandItem,
  type DrawerPlacement,
} from '@novalumo/ui-core';
import { NvIcon } from './icon.ts';
import { injectMessages } from './locale.ts';

let nextId = 0;

/** Binds behaviour to the element and unbinds it when the component goes away (in the browser only) */
const bindOnRender = (bind: (el: HTMLElement) => () => void) => {
  const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  const destroyRef = inject(DestroyRef);
  afterNextRender(() => destroyRef.onDestroy(bind(el)));
};

/**
 * Menu (a floating surface) holding NvMenuItem and NvMenuSeparator. Up and Down move between items.
 * With an id and popover="auto", a popovertarget button opens it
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

/** Popover. `<div nvPopover id="help">`. Put popovertarget="help" on the opener. An outside click or Esc closes it */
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

/** A menu item. Put an <svg nvIcon> first for an icon. checked makes it one of a set of choices (role="menuitemradio") and true marks the chosen one */
@Directive({
  selector: 'button[nvMenuItem]',
  host: {
    type: 'button',
    class: 'nv-menu__item',
    '[attr.role]': 'checked() === undefined ? "menuitem" : "menuitemradio"',
    '[attr.aria-checked]': 'checked() === undefined ? null : checked() ? "true" : "false"',
  },
})
export class NvMenuItem {
  readonly checked = input<boolean | undefined, unknown>(undefined, {
    transform: (v: unknown) => (v == null ? undefined : booleanAttribute(v)),
  });
}

@Directive({ selector: 'div[nvMenuSeparator]', host: { role: 'separator', class: 'nv-menu__sep' } })
export class NvMenuSeparator {}

/** Calls showModal() / close() on the native <dialog> to follow open, and sets open back to false when it closes */
const syncDialog = (el: HTMLDialogElement, open: () => boolean) =>
  effect(() => {
    // No opening or closing on the server (there is no showModal)
    if (typeof el.showModal !== 'function') return;
    if (open() && !el.open) el.showModal();
    if (!open() && el.open) el.close();
  });

/**
 * Dialog. `<dialog nvDialog [(open)]="open" heading="Confirm">`. The browser handles focus trapping and Esc.
 * Buttons along the bottom go in `<div nvDialogActions>`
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
  /** Confirmation of an action that can't be undone (role="alertdialog") */
  readonly alert = input(false, { transform: booleanAttribute });
  protected readonly titleId = `nv-dialog-${++nextId}-title`;

  constructor() {
    syncDialog(inject<ElementRef<HTMLDialogElement>>(ElementRef).nativeElement, this.open);
  }
}

/** Buttons along the bottom of a dialog */
@Directive({ selector: 'div[nvDialogActions]', host: { class: 'nv-dialog__actions' } })
export class NvDialogActions {}

/** Toast. Put role="status" on its container (role="alert" when urgent) */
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
 * Drawer. `<dialog nvDrawer [(open)]="open" heading="Menu" placement="start">`.
 * Closed by the close button at the top right, Esc or the backdrop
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
  /** end (from the right, the default), start (from the left), bottom (from the bottom) or full (a full-screen menu) */
  readonly placement = input<DrawerPlacement>('end');
  readonly glass = input(true, { transform: booleanAttribute });
  /** Accessible name of the close button */
  readonly closeLabel = input(injectMessages().close);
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

/**
 * Command palette: `<dialog nvCommandPalette [items]="items" [(open)]="open" hotkey="k" (valueChange)="run($event)"></dialog>`.
 * Filter by typing, move with Up/Down and pick an action with Enter or a click. Choosing closes it. core draws the contents
 */
@Directive({
  selector: 'dialog[nvCommandPalette]',
  host: {
    '[attr.id]': 'cid',
    '[class.nv-command]': 'true',
    '[class.nv-glass]': 'glass()',
    '[attr.aria-label]': 'label()',
    '[attr.data-nv-hotkey]': 'hotkey() ?? null',
    '(close)': 'open.set(false)',
    '(nv-change)': 'valueChange.emit($any($event).detail.value)',
  },
})
export class NvCommandPalette {
  readonly items = input.required<CommandItem[]>();
  readonly open = model(false);
  readonly label = input(injectMessages().commands);
  private readonly locale = injectMessages().locale;
  readonly inputLabel = input<string>();
  readonly placeholder = input<string>();
  readonly emptyText = input<string>();
  /** Key that toggles it together with Ctrl/⌘ (for example k) */
  readonly hotkey = input<string>();
  readonly glass = input(true, { transform: booleanAttribute });
  /** When an item is chosen (value) */
  readonly valueChange = output<string>();
  protected readonly cid = inject(new HostAttributeToken('id'), { optional: true }) ?? `nv-command-${++nextId}`;

  constructor() {
    const el = inject<ElementRef<HTMLDialogElement>>(ElementRef).nativeElement;
    const renderer = inject(Renderer2);
    // The template's [innerHTML] sanitizer drops attributes, so Renderer sets it
    effect(() => {
      const html = commandHTML({
        id: this.cid,
        items: this.items(),
        label: this.label(),
        inputLabel: this.inputLabel(),
        placeholder: this.placeholder(),
        emptyText: this.emptyText(),
        locale: this.locale,
      });
      renderer.setProperty(el, 'innerHTML', html);
    });
    syncDialog(el, this.open);
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => destroyRef.onDestroy(bindCommand(el)));
  }
}
