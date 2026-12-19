import type { JSX } from '@solidjs/web';
import { omit } from 'solid-js';
import { buttonClass, cx, type ButtonVariant, type ControlSize } from '@novalumo/ui-core';
import { Arrow } from './icon.tsx';

type Common = {
  variant?: ButtonVariant;
  size?: ControlSize;
  block?: boolean;
  /** 末尾に丸い矢印を付ける（次の画面へ・送信へなど「進む」操作だけ） */
  arrow?: boolean;
  /** アイコンだけの丸いボタン。aria-label を必ず付ける */
  iconOnly?: boolean;
  children?: JSX.Element;
};

export type ButtonProps = Common &
  (({ href?: undefined } & JSX.ButtonHTMLAttributes<HTMLButtonElement>) | ({ href: string } & JSX.AnchorHTMLAttributes<HTMLAnchorElement>));

/** ボタン。href を渡すと <a> になる */
export function Button(props: ButtonProps) {
  const rest = omit(props, 'variant', 'size', 'block', 'arrow', 'iconOnly', 'class', 'children');
  const cls = () =>
    cx(buttonClass({ variant: props.variant, size: props.size, block: props.block, iconOnly: props.iconOnly }), props.class as string);
  if (typeof props.href === 'string') {
    return (
      <a class={cls()} {...(rest as JSX.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {props.children}
        {props.arrow && <Arrow />}
      </a>
    );
  }
  const buttonRest = omit(rest as JSX.ButtonHTMLAttributes<HTMLButtonElement>, 'type');
  return (
    <button type={(props as JSX.ButtonHTMLAttributes<HTMLButtonElement>).type ?? 'button'} class={cls()} {...buttonRest}>
      {props.children}
      {props.arrow && <Arrow />}
    </button>
  );
}
