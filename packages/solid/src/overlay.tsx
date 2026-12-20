import type { JSX } from '@solidjs/web';
import { createEffect, createMemo, createUniqueId, omit, onSettled } from 'solid-js';
import {
  bindCommand,
  bindMenu,
  bindPopover,
  buttonClass,
  commandHTML,
  cx,
  drawerClass,
  isBackdropClick,
  type CommandItem,
  type DrawerPlacement,
  type IconName,
} from '@novalumo/ui-core';
import { Icon } from './icon.tsx';
import { ariaBool, callHandler } from './util.ts';
import { useMessages } from './locale.tsx';

export type MenuProps = JSX.HTMLAttributes<HTMLDivElement> & { label: string; glass?: boolean };

/** Menu (a floating surface). Up and Down move between items. With an id and popover="auto", a popovertarget button opens it */
export function Menu(props: MenuProps) {
  const rest = omit(props, 'label', 'glass', 'class');
  let el: HTMLDivElement | undefined;
  onSettled(() => (el ? bindMenu(el) : undefined));
  return (
    <div
      ref={(d) => (el = d)}
      role="menu"
      aria-label={props.label}
      class={cx('nv-menu', (props.glass ?? true) && 'nv-glass', props.class as string)}
      {...rest}
    />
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

export type MenuItemProps = JSX.ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Leading icon */
  icon?: IconName;
  /** Makes it one of a set of choices (role="menuitemradio"); true marks the chosen one */
  checked?: boolean;
};

export function MenuItem(props: MenuItemProps) {
  const rest = omit(props, 'class', 'icon', 'checked', 'children');
  return (
    <button
      type="button"
      role={props.checked === undefined ? 'menuitem' : 'menuitemradio'}
      aria-checked={ariaBool(props.checked)}
      class={cx('nv-menu__item', props.class as string)}
      {...rest}
    >
      {props.icon && <Icon name={props.icon} />}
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
};

/** Dialog. Opens a native <dialog> with showModal() (the browser handles focus trapping and Esc) */
export function Dialog(props: DialogProps) {
  const rest = omit(props, 'open', 'onClose', 'title', 'actions', 'glass', 'alert', 'class', 'children');
  let el: HTMLDialogElement | undefined;
  const titleId = titleIdOf();
  syncOpen(
    () => el,
    () => props.open,
  );
  return (
    <dialog
      ref={(d) => (el = d)}
      role={props.alert ? 'alertdialog' : undefined}
      class={cx('nv-dialog', (props.glass ?? true) && 'nv-glass', props.class as string)}
      aria-labelledby={titleId}
      onClose={() => props.onClose()}
      {...rest}
    >
      <h2 class="nv-dialog__title" id={titleId}>
        {props.title}
      </h2>
      {props.children}
      {props.actions != null && <div class="nv-dialog__actions">{props.actions}</div>}
    </dialog>
  );
}

export type ToastProps = JSX.HTMLAttributes<HTMLDivElement> & { glass?: boolean; icon?: boolean };

/** Toast. Put role="status" on its container (role="alert" when urgent) */
export function Toast(props: ToastProps) {
  const rest = omit(props, 'glass', 'icon', 'role', 'class', 'children');
  return (
    <div role={props.role ?? 'status'} class={cx('nv-toast', (props.glass ?? true) && 'nv-glass', props.class as string)} {...rest}>
      {(props.icon ?? true) && <Icon name="check" />}
      {props.children}
    </div>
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
