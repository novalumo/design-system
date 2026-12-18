import type { HTMLOlAttributes } from 'svelte/elements';
export type StepItem = {
    title: string;
    description?: string;
};
type $$ComponentProps = HTMLOlAttributes & {
    items: StepItem[];
    current: number;
};
declare const Steps: import("svelte").Component<$$ComponentProps, {}, "">;
type Steps = ReturnType<typeof Steps>;
export default Steps;
