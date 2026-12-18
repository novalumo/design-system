import type { HTMLAttributes } from 'svelte/elements';
type Props = HTMLAttributes<HTMLHeadingElement> & {
    /** 見出しのレベル。既定は 3 */
    level?: 2 | 3 | 4;
    /** 渡すとカード全体がこのリンクになる */
    href?: string;
};
declare const CardTitle: import("svelte").Component<Props, {}, "">;
type CardTitle = ReturnType<typeof CardTitle>;
export default CardTitle;
