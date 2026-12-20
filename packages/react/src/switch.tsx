'use client';

import { useState, type ButtonHTMLAttributes } from 'react';
import { cx } from '@novalumo/ui-core';

export type SwitchProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'children'> & {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
};

/**
 * Switch (a setting that applies immediately). Name it with aria-label or aria-labelledby.
 * Controlled when checked is passed; otherwise it keeps its own state from defaultChecked
 */
export function Switch({ checked, defaultChecked = false, onCheckedChange, onClick, className, ...rest }: SwitchProps) {
  const [inner, setInner] = useState(defaultChecked);
  const on = checked ?? inner;
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      className={cx('nv-switch', className)}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (checked === undefined) setInner(!on);
        onCheckedChange?.(!on);
      }}
      {...rest}
    />
  );
}
