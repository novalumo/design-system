import type { JSX } from '@solidjs/web';
import { createSignal, omit } from 'solid-js';
import { cx } from '@novalumo/ui-core';
import { ariaBool, callHandler } from './util.ts';

export type SwitchProps = Omit<JSX.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'children'> & {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
};

/**
 * スイッチ（押すとすぐ反映される設定）。名前は aria-label か aria-labelledby で付ける。
 * checked を渡すと制御、渡さなければ defaultChecked から内部で持つ
 */
export function Switch(props: SwitchProps) {
  const rest = omit(props, 'checked', 'defaultChecked', 'onCheckedChange', 'onClick', 'class');
  const [inner, setInner] = createSignal(props.defaultChecked ?? false);
  const on = () => props.checked ?? inner();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={ariaBool(on())}
      class={cx('nv-switch', props.class as string)}
      onClick={(e) => {
        callHandler(props.onClick, e);
        if (e.defaultPrevented) return;
        const next = !on();
        if (props.checked === undefined) setInner(next);
        props.onCheckedChange?.(next);
      }}
      {...rest}
    />
  );
}
