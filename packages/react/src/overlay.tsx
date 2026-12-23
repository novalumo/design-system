'use client';

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type DialogHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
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
import { useMessages } from './locale.tsx';

export type MenuProps = HTMLAttributes<HTMLDivElement> & {
  label: string;
  /** Also shows the label as a small heading */
  showLabel?: boolean;
  glass?: boolean;
};

/** Menu (a floating surface). Up and Down move between items. With an id and popover="auto", a popovertarget button opens it */
export function Menu({ label, showLabel = false, glass = true, className, children, ...rest }: MenuProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? bindMenu(ref.current) : undefined), []);
  return (
    <div ref={ref} role="menu" aria-label={label} className={cx('nv-menu', glass && 'nv-glass', className)} {...rest}>
      {showLabel && (
        <p className="nv-menu__label" aria-hidden="true">
          {label}
        </p>
      )}
      {children}
    </div>
  );
}

export type PopoverProps = HTMLAttributes<HTMLDivElement> & { id: string; glass?: boolean };

/** Popover. Put popoverTarget={id} on the opener. An outside click or Esc closes it */
export function Popover({ id, glass = true, className, ...rest }: PopoverProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? bindPopover(ref.current) : undefined), []);
  return <div ref={ref} id={id} popover="auto" className={cx('nv-popover', glass && 'nv-glass', className)} {...rest} />;
}

type MenuItemOwn = {
  /** Leading icon */
  icon?: IconName;
  /** Element to use instead of the icon */
  iconNode?: ReactNode;
  /** Makes it one of a set of choices (role="menuitemradio"); true marks the chosen one */
  checked?: boolean;
};

export type MenuItemProps = MenuItemOwn &
  (({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>) | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>));

/** A menu item. Becomes an <a> when given href, for a choice that leads to another page */
export function MenuItem({ icon, iconNode, checked, className, children, ...rest }: MenuItemProps) {
  const own = {
    role: checked === undefined ? 'menuitem' : 'menuitemradio',
    'aria-checked': checked,
    className: cx('nv-menu__item', className),
  };
  const content = (
    <>
      {iconNode ?? (icon && <Icon name={icon} />)}
      {children}
    </>
  );
  if (typeof rest.href === 'string') {
    return (
      <a {...own} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" {...own} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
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
export function Dialog({
  open,
  onClose,
  title,
  actions,
  glass = true,
  alert = false,
  closable = false,
  closeLabel,
  busy = false,
  full = false,
  className,
  children,
  ...rest
}: DialogProps) {
  const t = useMessages();
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = `nv${useId().replace(/:/g, '')}-title`;
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  useEffect(() => (ref.current ? bindDialog(ref.current) : undefined), []);
  const heading = (
    <h2 className="nv-dialog__title" id={titleId}>
      {title}
    </h2>
  );
  return (
    <dialog
      ref={ref}
      role={alert ? 'alertdialog' : undefined}
      className={cx(dialogClass({ glass, full }), className)}
      aria-labelledby={titleId}
      aria-busy={busy ? 'true' : undefined}
      data-nv-closable={closable ? '' : undefined}
      onClose={onClose}
      {...rest}
    >
      {closable ? (
        <div className="nv-dialog__head">
          {heading}
          <button
            type="button"
            className={cx(buttonClass({ variant: 'ghost', iconOnly: true }), 'nv-dialog__close')}
            aria-label={closeLabel ?? t.close}
            disabled={busy}
          >
            <Icon name="close" />
          </button>
        </div>
      ) : (
        heading
      )}
      {full ? <div className="nv-dialog__body">{children}</div> : children}
      {actions != null && <div className="nv-dialog__actions">{actions}</div>}
    </dialog>
  );
}

export type ToastProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  glass?: boolean;
  icon?: boolean;
  /** Colour and icon by result. Without it, the ink check */
  variant?: AlertVariant;
  /** Heading above the text */
  title?: ReactNode;
};

/** Toast: a result that needs no answer. role is status, or alert for danger. Stack several in a ToastGroup */
export function Toast({ glass = true, icon = true, variant, title, role, className, children, ...rest }: ToastProps) {
  return (
    <div
      role={role ?? (variant === 'danger' ? 'alert' : 'status')}
      className={cx(toastClass({ variant, titled: title != null, glass }), className)}
      {...rest}
    >
      {icon && <Icon name={variant ? alertIcon[variant] : 'check'} />}
      {title != null ? (
        <div className="nv-toast__text">
          <p className="nv-toast__title">{title}</p>
          {children != null && <span>{children}</span>}
        </div>
      ) : (
        children
      )}
    </div>
  );
}

export type ToastGroupProps = HTMLAttributes<HTMLDivElement> & {
  placement?: ToastPlacement;
  /** Name of the area */
  label?: string;
};

/** Where Toasts stack, fixed to an edge of the screen. Keep it on the page and add Toasts to it, so they are announced */
export function ToastGroup({ placement, label, className, ...rest }: ToastGroupProps) {
  const t = useMessages();
  return (
    <div
      role="region"
      aria-label={label ?? t.notifications}
      aria-live="polite"
      className={cx(toastGroupClass(placement), className)}
      {...rest}
    />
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
