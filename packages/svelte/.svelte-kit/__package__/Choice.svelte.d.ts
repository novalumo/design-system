import type { HTMLInputAttributes } from 'svelte/elements';
type Props = Omit<HTMLInputAttributes, 'type' | 'title'> & {
    title: string;
    description?: string;
    /** 既定は radio */
    type?: 'radio' | 'checkbox';
};
declare const Choice: import("svelte").Component<Props, {}, "">;
type Choice = ReturnType<typeof Choice>;
export default Choice;
