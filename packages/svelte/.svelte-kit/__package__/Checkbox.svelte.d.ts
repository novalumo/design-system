import type { HTMLInputAttributes } from 'svelte/elements';
type $$ComponentProps = Omit<HTMLInputAttributes, 'type'> & {
    label: string;
};
declare const Checkbox: import("svelte").Component<$$ComponentProps, {}, "checked">;
type Checkbox = ReturnType<typeof Checkbox>;
export default Checkbox;
