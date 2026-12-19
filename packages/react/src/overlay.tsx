import { useEffect, useId, useRef, type ButtonHTMLAttributes, type DialogHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { bindMenu, bindPopover, buttonClass, cx, drawerClass, isBackdropClick, type DrawerPlacement } from '@novalumo/ui-core';
import { Icon } from './icon.tsx';

export type MenuProps = HTMLAttributes<HTMLDivElement> & { label: string; glass?: boolean };

/** メニュー（浮く面）。上下キーで項目を移る。id と popover="auto" を付けると、popovertarget のボタンで開くメニューになる */
export function Menu({ label, glass = true, className, ...rest }: MenuProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? bindMenu(ref.current) : undefined), []);
  return <div ref={ref} role="menu" aria-label={label} className={cx('nv-menu', glass && 'nv-glass', className)} {...rest} />;
}

export type PopoverProps = HTMLAttributes<HTMLDivElement> & { id: string; glass?: boolean };

/** ポップオーバー。開くボタンに popoverTarget={id} を付ける。外を押す・Esc で閉じる */
export function Popover({ id, glass = true, className, ...rest }: PopoverProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? bindPopover(ref.current) : undefined), []);
  return <div ref={ref} id={id} popover="auto" className={cx('nv-popover', glass && 'nv-glass', className)} {...rest} />;
}

export function MenuItem({ className, ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" role="menuitem" className={cx('nv-menu__item', className)} {...rest} />;
}

export function MenuSeparator({ className }: { className?: string }) {
  return <div role="separator" className={cx('nv-menu__sep', className)} />;
}

export type DialogProps = Omit<DialogHTMLAttributes<HTMLDialogElement>, 'open' | 'title'> & {
  open: boolean;
  /** Esc・背景・閉じるボタンで閉じたとき */
  onClose: () => void;
  title: ReactNode;
  /** 下に並べるボタン */
  actions?: ReactNode;
  glass?: boolean;
  /** 取り消せない操作の確認（role="alertdialog"） */
  alert?: boolean;
};

/** ダイアログ。ネイティブの <dialog> を showModal() で開く（フォーカスの閉じ込めと Esc はブラウザが行う） */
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

/** トースト。置き場所に role="status"（急ぎは role="alert"） */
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
  /** 閉じるボタン・Esc・背景で閉じたとき */
  onClose: () => void;
  title: ReactNode;
  /** end（右から、既定）・start（左から）・bottom（下から）・full（全画面メニュー） */
  placement?: DrawerPlacement;
  glass?: boolean;
  /** 閉じるボタンの読み上げ名 */
  closeLabel?: string;
};

/** ドロワー。ネイティブの <dialog> を showModal() で開く */
export function Drawer({
  open,
  onClose,
  title,
  placement = 'end',
  glass = true,
  closeLabel = '閉じる',
  className,
  children,
  onClick,
  ...rest
}: DrawerProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = `nv${useId().replace(/:/g, '')}-title`;
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    // 地の部分を押したら閉じる。キーボードでは <dialog> が Esc で閉じるので、key のハンドラーは要らない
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
