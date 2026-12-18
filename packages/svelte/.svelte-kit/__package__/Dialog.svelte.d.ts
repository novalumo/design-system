import type { Snippet } from 'svelte';
import type { HTMLDialogAttributes } from 'svelte/elements';
type Props = Omit<HTMLDialogAttributes, 'open' | 'title'> & {
    /** bind:open で開閉する */
    open?: boolean;
    title: string;
    /** 下に並べるボタン */
    actions?: Snippet;
    glass?: boolean;
};
declare const Dialog: import("svelte").Component<Props, {}, "open">;
type Dialog = ReturnType<typeof Dialog>;
export default Dialog;
