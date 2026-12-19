import type { JSX } from '@solidjs/web';
import { omit } from 'solid-js';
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
  children?: JSX.Element;
};

export type ButtonProps = Common &
  (({ href?: undefined } & JSX.ButtonHTMLAttributes<HTMLButtonElement>) | ({ href: string } & JSX.AnchorHTMLAttributes<HTMLAnchorElement>));

/** Button. Becomes an <a> when given href */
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
