import type { HTMLAttributes } from 'svelte/elements';
type Props = HTMLAttributes<HTMLElement> & {
    current: number;
    total: number;
    /** ページ番号からリンク先を作る */
    href: (page: number) => string;
    label?: string;
    /** 読み上げ用の「n ページ」 */
    pageLabel?: (page: number) => string;
};
declare const Pagination: import("svelte").Component<Props, {}, "">;
type Pagination = ReturnType<typeof Pagination>;
export default Pagination;
