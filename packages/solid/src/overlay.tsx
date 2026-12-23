import type { JSX } from '@solidjs/web';
import { createEffect, createMemo, createUniqueId, omit, onSettled } from 'solid-js';
import {
  alertIcon,
  bindCommand,
  bindDialog,
  bindMenu,
  bindPopover,
  buttonClass,
  commandHTML,
  cx,
  dialogClass,
  drawerClass,
  isBackdropClick,
  toastClass,
  toastGroupClass,
  type AlertVariant,
  type CommandItem,
  type DrawerPlacement,
  type IconName,
  type ToastPlacement,
} from '@novalumo/ui-core';
import { Icon } from './icon.tsx';
import { ariaBool, callHandler } from './util.ts';
import { useMessages } from './locale.tsx';

export type MenuProps = JSX.HTMLAttributes<HTMLDivElement> & {
  label: string;
  /** Also shows the label as a small heading */
  showLabel?: boolean;
  glass?: boolean;
};

/** Menu (a floating surface). Up and Down move between items. With an id and popover="auto", a popovertarget button opens it */
export function Menu(props: MenuProps) {
  const rest = omit(props, 'label', 'showLabel', 'glass', 'class', 'children');
  let el: HTMLDivElement | undefined;
  onSettled(() => (el ? bindMenu(el) : undefined));
  return (
    <div
      ref={(d) => (el = d)}
      role="menu"
      aria-label={props.label}
      class={cx('nv-menu', (props.glass ?? true) && 'nv-glass', props.class as string)}
      {...rest}
    >
      {props.showLabel && (
        <p class="nv-menu__label" aria-hidden="true">
          {props.label}
        </p>
      )}
      {props.children}
    </div>
  );
}

export type PopoverProps = JSX.HTMLAttributes<HTMLDivElement> & { id: string; glass?: boolean };

/** Popover. Put popovertarget={id} on the opener. An outside click or Esc closes it */
export function Popover(props: PopoverProps) {
  const rest = omit(props, 'id', 'glass', 'class');
  let el: HTMLDivElement | undefined;
  onSettled(() => (el ? bindPopover(el) : undefined));
  return (
    <div
      ref={(d) => (el = d)}
      id={props.id}
      popover="auto"
      class={cx('nv-popover', (props.glass ?? true) && 'nv-glass', props.class as string)}
      {...rest}
    />
  );
}

type MenuItemOwn = {
  /** Leading icon */
  icon?: IconName;
  /** Element to use instead of the icon */
  iconNode?: JSX.Element;
  /** Makes it one of a set of choices (role="menuitemradio"); true marks the chosen one */
  checked?: boolean;
};

export type MenuItemProps = MenuItemOwn &
  (({ href?: undefined } & JSX.ButtonHTMLAttributes<HTMLButtonElement>) | ({ href: string } & JSX.AnchorHTMLAttributes<HTMLAnchorElement>));

/** A menu item. Becomes an <a> when given href, for a choice that leads to another page */
export function MenuItem(props: MenuItemProps) {
  const rest = omit(props, 'class', 'icon', 'iconNode', 'checked', 'children');
  if (typeof props.href === 'string') {
    return (
      <a
        role={props.checked === undefined ? 'menuitem' : 'menuitemradio'}
        aria-checked={ariaBool(props.checked)}
        class={cx('nv-menu__item', props.class as string)}
        {...(rest as JSX.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {props.iconNode ?? (props.icon && <Icon name={props.icon} />)}
        {props.children}
      </a>
    );
  }
  return (
    <button
      type="button"
      role={props.checked === undefined ? 'menuitem' : 'menuitemradio'}
      aria-checked={ariaBool(props.checked)}
      class={cx('nv-menu__item', props.class as string)}
      {...(rest as JSX.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {props.iconNode ?? (props.icon && <Icon name={props.icon} />)}
      {props.children}
    </button>
  );
}

export function MenuSeparator(props: { class?: string }) {
  return <div role="separator" class={cx('nv-menu__sep', props.class)} />;
}

const titleIdOf = () => `nv${createUniqueId().replace(/[^a-zA-Z0-9_-]/g, '')}-title`;

/** Calls showModal() / close() on the <dialog> to follow open */
function syncOpen(dialog: () => HTMLDialogElement | undefined, open: () => boolean) {
  createEffect(open, (isOpen) => {
    const d = dialog();
    if (!d) return;
    if (isOpen && !d.open) d.showModal();
    if (!isOpen && d.open) d.close();
  });
}

export type DialogProps = Omit<JSX.DialogHtmlAttributes<HTMLDialogElement>, 'open' | 'title'> & {
  open: boolean;
  /** When closed by Esc, the backdrop or the close button */
  onClose: () => void;
  title: JSX.Element;
  /** Buttons along the bottom */
  actions?: JSX.Element;
  glass?: boolean;
  /** Confirmation of an action that can't be undone (role="alertdialog") */
  alert?: boolean;
  /** Adds a close button next to the title, and a click on the backdrop closes it */
  closable?: boolean;
  /** Accessible name of the close button */
  closeLabel?: string;
  /** While true nothing closes it (Esc, the close button, the backdrop) */
  busy?: boolean;
  /** Fills the screen, for doing one thing at a time */
  full?: boolean;
};

/** Dialog. Opens a native <dialog> with showModal() (the browser handles focus trapping and Esc). To start afresh each time, render children only while open */
export function Dialog(props: DialogProps) {
  const t = useMessages();
  const rest = omit(
    props,
    'open',
    'onClose',
    'title',
    'actions',
    'glass',
    'alert',
    'closable',
    'closeLabel',
    'busy',
    'full',
    'class',
    'children',
  );
  let el: HTMLDialogElement | undefined;
  const titleId = titleIdOf();
  syncOpen(
    () => el,
    () => props.open,
  );
  onSettled(() => (el ? bindDialog(el) : undefined));
  const heading = () => (
    <h2 class="nv-dialog__title" id={titleId}>
      {props.title}
    </h2>
  );
  return (
    <dialog
      ref={(d) => (el = d)}
      role={props.alert ? 'alertdialog' : undefined}
      class={cx(dialogClass({ glass: props.glass, full: props.full }), props.class as string)}
      aria-labelledby={titleId}
      aria-busy={props.busy ? 'true' : undefined}
      data-nv-closable={props.closable ? '' : undefined}
      onClose={() => props.onClose()}
      {...rest}
    >
      {props.closable ? (
        <div class="nv-dialog__head">
          {heading()}
          <button
            type="button"
            class={cx(buttonClass({ variant: 'ghost', iconOnly: true }), 'nv-dialog__close')}
            aria-label={props.closeLabel ?? t.close}
            disabled={props.busy}
          >
            <Icon name="close" />
          </button>
        </div>
      ) : (
        heading()
      )}
      {props.full ? <div class="nv-dialog__body">{props.children}</div> : props.children}
      {props.actions != null && <div class="nv-dialog__actions">{props.actions}</div>}
    </dialog>
  );
}

export type ToastProps = Omit<JSX.HTMLAttributes<HTMLDivElement>, 'title'> & {
  glass?: boolean;
  icon?: boolean;
  /** Colour and icon by result. Without it, the ink check */
  variant?: AlertVariant;
  /** Heading above the text */
  title?: JSX.Element;
};

/** Toast: a result that needs no answer. role is status, or alert for danger. Stack several in a ToastGroup */
export function Toast(props: ToastProps) {
  const rest = omit(props, 'glass', 'icon', 'variant', 'title', 'role', 'class', 'children');
  return (
    <div
      role={props.role ?? (props.variant === 'danger' ? 'alert' : 'status')}
      class={cx(toastClass({ variant: props.variant, titled: props.title != null, glass: props.glass }), props.class as string)}
      {...rest}
    >
      {(props.icon ?? true) && <Icon name={props.variant ? alertIcon[props.variant] : 'check'} />}
      {props.title != null ? (
        <div class="nv-toast__text">
          <p class="nv-toast__title">{props.title}</p>
          {props.children != null && <span>{props.children}</span>}
        </div>
      ) : (
        props.children
      )}
    </div>
  );
}

export type ToastGroupProps = JSX.HTMLAttributes<HTMLDivElement> & {
  placement?: ToastPlacement;
  /** Name of the area */
  label?: string;
};

/** Where Toasts stack, fixed to an edge of the screen. Keep it on the page and add Toasts to it, so they are announced */
export function ToastGroup(props: ToastGroupProps) {
  const t = useMessages();
  const rest = omit(props, 'placement', 'label', 'class');
  return (
    <div
      role="region"
      aria-label={props.label ?? t.notifications}
      aria-live="polite"
      class={cx(toastGroupClass(props.placement), props.class as string)}
      {...rest}
    />
  );
}

export type DrawerProps = Omit<JSX.DialogHtmlAttributes<HTMLDialogElement>, 'open' | 'title'> & {
  open: boolean;
  /** When closed by the close button, Esc or the backdrop */
  onClose: () => void;
  title: JSX.Element;
  /** end (from the right, the default), start (from the left), bottom (from the bottom) or full (a full-screen menu) */
  placement?: DrawerPlacement;
  glass?: boolean;
  /** Accessible name of the close button */
  closeLabel?: string;
};

/** Drawer. Opens a native <dialog> with showModal() */
export function Drawer(props: DrawerProps) {
  const t = useMessages();
  const rest = omit(props, 'open', 'onClose', 'title', 'placement', 'glass', 'closeLabel', 'class', 'children', 'onClick');
  let el: HTMLDialogElement | undefined;
  const titleId = titleIdOf();
  syncOpen(
    () => el,
    () => props.open,
  );
  return (
    // Clicking the backdrop closes it. On the keyboard <dialog> closes with Esc, so no key handler is needed
    // oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={(d) => (el = d)}
      class={cx(drawerClass(props.placement ?? 'end', props.glass ?? true), props.class as string)}
      aria-labelledby={titleId}
      onClose={() => props.onClose()}
      onClick={(e) => {
        callHandler(props.onClick, e);
        if (el && isBackdropClick(el, e)) el.close();
      }}
      {...rest}
    >
      <div class="nv-drawer__head">
        <h2 class="nv-drawer__title" id={titleId}>
          {props.title}
        </h2>
        <button
          type="button"
          class={buttonClass({ variant: 'ghost', iconOnly: true })}
          aria-label={props.closeLabel ?? t.close}
          onClick={() => el?.close()}
        >
          <Icon name="close" />
        </button>
      </div>
      <div class="nv-drawer__body">{props.children}</div>
    </dialog>
  );
}

export type CommandPaletteProps = Omit<JSX.DialogHtmlAttributes<HTMLDialogElement>, 'open' | 'children'> & {
  items: CommandItem[];
  open?: boolean;
  /** When closed by Esc, the backdrop or after choosing */
  onClose?: () => void;
  /** When an item is chosen (value) */
  onValueChange?: (value: string) => void;
  label?: string;
  inputLabel?: string;
  placeholder?: string;
  emptyText?: string;
  /** Key that toggles it together with Ctrl/⌘ (for example k) */
  hotkey?: string;
  glass?: boolean;
};

/**
 * Command palette: a dialog to filter by typing, move with Up/Down and pick an action with Enter or a click. Choosing closes it.
 * With hotkey="k", Ctrl/⌘+K also toggles it. core draws the contents
 */
export function CommandPalette(props: CommandPaletteProps) {
  const t = useMessages();
  const rest = omit(
    props,
    'id',
    'items',
    'open',
    'onClose',
    'onValueChange',
    'label',
    'inputLabel',
    'placeholder',
    'emptyText',
    'hotkey',
    'glass',
    'class',
  );
  const auto = `nv${createUniqueId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const cid = () => (typeof props.id === 'string' ? props.id : auto);
  let el: HTMLDialogElement | undefined;
  syncOpen(
    () => el,
    () => props.open ?? false,
  );
  const html = createMemo(() =>
    commandHTML({
      id: cid(),
      items: props.items,
      label: props.label ?? t.commands,
      inputLabel: props.inputLabel,
      placeholder: props.placeholder,
      emptyText: props.emptyText,
      locale: t.locale,
    }),
  );
  onSettled(() => {
    if (!el) return;
    const root = el;
    const off = bindCommand(root);
    const onChange = (e: Event) => props.onValueChange?.((e as CustomEvent<{ value: string }>).detail.value);
    root.addEventListener('nv-change', onChange);
    return () => {
      off();
      root.removeEventListener('nv-change', onChange);
    };
  });
  return (
    <dialog
      ref={(d) => (el = d)}
      id={cid()}
      class={cx('nv-command', (props.glass ?? true) && 'nv-glass', props.class as string)}
      aria-label={props.label ?? t.commands}
      data-nv-hotkey={props.hotkey}
      onClose={() => props.onClose?.()}
      {...rest}
      innerHTML={html()}
    />
  );
}
