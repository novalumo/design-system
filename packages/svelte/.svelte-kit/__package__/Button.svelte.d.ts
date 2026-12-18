import type { Snippet } from 'svelte';
import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
import { type ButtonVariant, type ControlSize } from '@novalumo/ui-core';
type Common = {
    variant?: ButtonVariant;
    size?: ControlSize;
    block?: boolean;
    /** 末尾に丸い矢印を付ける（次の画面へ・送信へなど「進む」操作だけ） */
    arrow?: boolean;
    /** アイコンだけの丸いボタン。aria-label を必ず付ける */
    iconOnly?: boolean;
    children?: Snippet;
};
export type ButtonProps = Common & ((HTMLButtonAttributes & {
    href?: undefined;
}) | (HTMLAnchorAttributes & {
    href: string;
}));
declare const Button: import("svelte").Component<ButtonProps, {}, "">;
type Button = ReturnType<typeof Button>;
export default Button;
