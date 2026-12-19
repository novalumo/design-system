import type { JSX } from '@solidjs/web';
import { createEffect, createUniqueId, omit, onSettled } from 'solid-js';
import { bindMenu, bindPopover, buttonClass, cx, drawerClass, isBackdropClick, type DrawerPlacement } from '@novalumo/ui-core';
import { Icon } from './icon.tsx';
import { callHandler } from './util.ts';

export type MenuProps = JSX.HTMLAttributes<HTMLDivElement> & { label: string; glass?: boolean };

/** メニュー（浮く面）。上下キーで項目を移る。id と popover="auto" を付けると、popovertarget のボタンで開くメニューになる */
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

/** ポップオーバー。開くボタンに popovertarget={id} を付ける。外を押す・Esc で閉じる */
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

export function MenuItem(props: JSX.ButtonHTMLAttributes<HTMLButtonElement>) {
  const rest = omit(props, 'class');
  return <button type="button" role="menuitem" class={cx('nv-menu__item', props.class as string)} {...rest} />;
}

export function MenuSeparator(props: { class?: string }) {
  return <div role="separator" class={cx('nv-menu__sep', props.class)} />;
}

const titleIdOf = () => `nv${createUniqueId().replace(/[^a-zA-Z0-9_-]/g, '')}-title`;

/** open に合わせて <dialog> を showModal() / close() する */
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
  /** Esc・背景・閉じるボタンで閉じたとき */
  onClose: () => void;
  title: JSX.Element;
  /** 下に並べるボタン */
  actions?: JSX.Element;
  glass?: boolean;
  /** 取り消せない操作の確認（role="alertdialog"） */
  alert?: boolean;
};

/** ダイアログ。ネイティブの <dialog> を showModal() で開く（フォーカスの閉じ込めと Esc はブラウザが行う） */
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

/** トースト。置き場所に role="status"（急ぎは role="alert"） */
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
  /** 閉じるボタン・Esc・背景で閉じたとき */
  onClose: () => void;
  title: JSX.Element;
  /** end（右から、既定）・start（左から）・bottom（下から）・full（全画面メニュー） */
  placement?: DrawerPlacement;
  glass?: boolean;
  /** 閉じるボタンの読み上げ名 */
  closeLabel?: string;
};

/** ドロワー。ネイティブの <dialog> を showModal() で開く */
export function Drawer(props: DrawerProps) {
  const rest = omit(props, 'open', 'onClose', 'title', 'placement', 'glass', 'closeLabel', 'class', 'children', 'onClick');
  let el: HTMLDialogElement | undefined;
  const titleId = titleIdOf();
  syncOpen(
    () => el,
    () => props.open,
  );
  return (
    // 地の部分を押したら閉じる。キーボードでは <dialog> が Esc で閉じるので、key のハンドラーは要らない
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
          aria-label={props.closeLabel ?? '閉じる'}
          onClick={() => el?.close()}
        >
          <Icon name="close" />
        </button>
      </div>
      <div class="nv-drawer__body">{props.children}</div>
    </dialog>
  );
}
