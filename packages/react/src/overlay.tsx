'use client';

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  type ButtonHTMLAttributes,
  type DialogHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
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
import { useMessages } from './locale.tsx';

export type MenuProps = HTMLAttributes<HTMLDivElement> & { label: string; glass?: boolean };

/** Menu (a floating surface). Up and Down move between items. With an id and popover="auto", a popovertarget button opens it */
export function Menu({ label, glass = true, className, ...rest }: MenuProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? bindMenu(ref.current) : undefined), []);
  return <div ref={ref} role="menu" aria-label={label} className={cx('nv-menu', glass && 'nv-glass', className)} {...rest} />;
}

export type PopoverProps = HTMLAttributes<HTMLDivElement> & { id: string; glass?: boolean };

/** Popover. Put popoverTarget={id} on the opener. An outside click or Esc closes it */
export function Popover({ id, glass = true, className, ...rest }: PopoverProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? bindPopover(ref.current) : undefined), []);
  return <div ref={ref} id={id} popover="auto" className={cx('nv-popover', glass && 'nv-glass', className)} {...rest} />;
}

export type MenuItemProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Leading icon */
  icon?: IconName;
  /** Makes it one of a set of choices (role="menuitemradio"); true marks the chosen one */
  checked?: boolean;
};

export function MenuItem({ icon, checked, className, children, ...rest }: MenuItemProps) {
  return (
    <button
      type="button"
      role={checked === undefined ? 'menuitem' : 'menuitemradio'}
      aria-checked={checked === undefined ? undefined : checked}
      className={cx('nv-menu__item', className)}
      {...rest}
    >
      {icon && <Icon name={icon} />}
      {children}
    </button>
  );
}

export function MenuSeparator({ className }: { className?: string }) {
  return <div role="separator" className={cx('nv-menu__sep', className)} />;
}

export type DialogProps = Omit<DialogHTMLAttributes<HTMLDialogElement>, 'open' | 'title'> & {
  open: boolean;
  /** When closed by Esc, the backdrop or the close button */
  onClose: () => void;
  title: ReactNode;
  /** Buttons along the bottom */
  actions?: ReactNode;
  glass?: boolean;
  /** Confirmation of an action that can't be undone (role="alertdialog") */
  alert?: boolean;
};

/** Dialog. Opens a native <dialog> with showModal() (the browser handles focus trapping and Esc) */
export function Dialog({ open, onClose, title, actions, glass = true, alert = false, className, children, ...rest }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = `nv${useId().replace(/:/g, '')}-title`;
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      role={alert ? 'alertdialog' : undefined}
      className={cx('nv-dialog', glass && 'nv-glass', className)}
      aria-labelledby={titleId}
      onClose={onClose}
      {...rest}
    >
      <h2 className="nv-dialog__title" id={titleId}>
        {title}
      </h2>
      {children}
      {actions != null && <div className="nv-dialog__actions">{actions}</div>}
    </dialog>
  );
}

export type ToastProps = HTMLAttributes<HTMLDivElement> & { glass?: boolean; icon?: boolean };

/** Toast. Put role="status" on its container (role="alert" when urgent) */
export function Toast({ glass = true, icon = true, role = 'status', className, children, ...rest }: ToastProps) {
  return (
    <div role={role} className={cx('nv-toast', glass && 'nv-glass', className)} {...rest}>
      {icon && <Icon name="check" />}
      {children}
    </div>
  );
}

export type DrawerProps = Omit<DialogHTMLAttributes<HTMLDialogElement>, 'open' | 'title'> & {
  open: boolean;
  /** When closed by the close button, Esc or the backdrop */
  onClose: () => void;
  title: ReactNode;
  /** end (from the right, the default), start (from the left), bottom (from the bottom) or full (a full-screen menu) */
  placement?: DrawerPlacement;
  glass?: boolean;
  /** Accessible name of the close button */
  closeLabel?: string;
};

/** Drawer. Opens a native <dialog> with showModal() */
export function Drawer({
  open,
  onClose,
  title,
  placement = 'end',
  glass = true,
  closeLabel,
  className,
  children,
  onClick,
  ...rest
}: DrawerProps) {
  const t = useMessages();
  closeLabel ??= t.close;
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = `nv${useId().replace(/:/g, '')}-title`;
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    // Clicking the backdrop closes it. On the keyboard <dialog> closes with Esc, so no key handler is needed
    // oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={ref}
      className={cx(drawerClass(placement, glass), className)}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        onClick?.(e);
        if (ref.current && isBackdropClick(ref.current, e.nativeEvent)) ref.current.close();
      }}
      {...rest}
    >
      <div className="nv-drawer__head">
        <h2 className="nv-drawer__title" id={titleId}>
          {title}
        </h2>
        <button
          type="button"
          className={buttonClass({ variant: 'ghost', iconOnly: true })}
          aria-label={closeLabel}
          onClick={() => ref.current?.close()}
        >
          <Icon name="close" />
        </button>
      </div>
      <div className="nv-drawer__body">{children}</div>
    </dialog>
  );
}

export type CommandPaletteProps = Omit<DialogHTMLAttributes<HTMLDialogElement>, 'open' | 'children'> & {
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
export function CommandPalette({
  id,
  items,
  open = false,
  onClose,
  onValueChange,
  label,
  inputLabel,
  placeholder,
  emptyText,
  hotkey,
  glass = true,
  className,
  ...rest
}: CommandPaletteProps) {
  const t = useMessages();
  label ??= t.commands;
  const auto = useId();
  const cid = id ?? `nv${auto.replace(/:/g, '')}`;
  const ref = useRef<HTMLDialogElement>(null);
  const handler = useRef(onValueChange);
  useEffect(() => {
    handler.current = onValueChange;
  });
  const html = useMemo(
    () => commandHTML({ id: cid, items, label, inputLabel, placeholder, emptyText, locale: t.locale }),
    [cid, items, label, inputLabel, placeholder, emptyText, t.locale],
  );
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const off = bindCommand(el);
    const onChange = (e: Event) => handler.current?.((e as CustomEvent<{ value: string }>).detail.value);
    el.addEventListener('nv-change', onChange);
    return () => {
      off();
      el.removeEventListener('nv-change', onChange);
    };
  }, []);
  return (
    <dialog
      ref={ref}
      id={cid}
      className={cx('nv-command', glass && 'nv-glass', className)}
      aria-label={label}
      data-nv-hotkey={hotkey}
      onClose={onClose}
      {...rest}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
