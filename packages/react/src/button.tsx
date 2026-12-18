import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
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
  children?: ReactNode;
};

export type ButtonProps = Common &
  (({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>) | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>));

/** ボタン。href を渡すと <a> になる */
export function Button({ variant, size, block, arrow, iconOnly, className, children, ...rest }: ButtonProps) {
  const cls = cx(buttonClass({ variant, size, block, iconOnly }), className);
  const content = (
    <>
      {children}
      {arrow && <Arrow />}
    </>
  );
  if (typeof rest.href === 'string') {
    return (
      <a className={cls} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </a>
    );
  }
  const { type = 'button', ...buttonRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={type} className={cls} {...buttonRest}>
      {content}
    </button>
  );
}
