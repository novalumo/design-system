import { useState, type ButtonHTMLAttributes } from 'react';
import { cx } from '@novalumo/ui-core';

export type SwitchProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'children'> & {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
};

/**
 * スイッチ（押すとすぐ反映される設定）。名前は aria-label か aria-labelledby で付ける。
 * checked を渡すと制御、渡さなければ defaultChecked から内部で持つ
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
