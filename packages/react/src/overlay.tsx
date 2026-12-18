import { useEffect, useId, useRef, type ButtonHTMLAttributes, type DialogHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '@novalumo/ui-core';
import { Icon } from './icon.tsx';

export type MenuProps = HTMLAttributes<HTMLDivElement> & { label: string; glass?: boolean };

/** メニュー（浮く面） */
export function Menu({ label, glass = true, className, ...rest }: MenuProps) {
  return <div role="menu" aria-label={label} className={cx('nv-menu', glass && 'nv-glass', className)} {...rest} />;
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
};

/** ダイアログ。ネイティブの <dialog> を showModal() で開く（フォーカスの閉じ込めと Esc はブラウザが行う） */
export function Dialog({ open, onClose, title, actions, glass = true, className, children, ...rest }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = `nv${useId().replace(/:/g, '')}-title`;
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} className={cx('nv-dialog', glass && 'nv-glass', className)} aria-labelledby={titleId} onClose={onClose} {...rest}>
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
