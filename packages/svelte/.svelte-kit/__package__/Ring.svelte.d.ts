import type { HTMLAttributes } from 'svelte/elements';
type Props = HTMLAttributes<HTMLSpanElement> & {
    /** 0〜100 */
    value: number;
    /** 読み上げ用の説明。省略すると「72 パーセント」 */
    label?: string;
};
declare const Ring: import("svelte").Component<Props, {}, "">;
type Ring = ReturnType<typeof Ring>;
export default Ring;
