'use client';

import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { buttonClass, cx, type ButtonVariant, type ControlSize } from '@novalumo/ui-core';
import { Arrow } from './icon.tsx';

type Common = {
  variant?: ButtonVariant;
  size?: ControlSize;
  block?: boolean;
  /** Adds a trailing round arrow (only for “go forward” actions such as next screen or submit) */
  arrow?: boolean;
  /** Round icon-only button. Always give it an aria-label */
  iconOnly?: boolean;
  /** A short second line under the text */
  note?: ReactNode;
  children?: ReactNode;
};

export type ButtonProps = Common &
  (({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>) | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>));

/** Button. Becomes an <a> when given href */
export function Button({ variant, size, block, arrow, iconOnly, note, className, children, ...rest }: ButtonProps) {
  const cls = cx(buttonClass({ variant, size, block, iconOnly }), className);
  const content = (
    <>
      {note != null ? (
        <span className="nv-button__text">
          {children}
          <small>{note}</small>
        </span>
      ) : (
        children
      )}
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
