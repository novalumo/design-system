import type { HTMLAttributes } from 'svelte/elements';
export type TabItem = {
    value: string;
    label: string;
    disabled?: boolean;
    controls?: string;
};
type Props = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
    items: TabItem[];
    /** タブの並びの名前 */
    label: string;
    /** 選んでいるタブ。bind:value で受け渡す */
    value?: string;
    onValueChange?: (value: string) => void;
};
declare const Tabs: import("svelte").Component<Props, {}, "value">;
type Tabs = ReturnType<typeof Tabs>;
export default Tabs;
