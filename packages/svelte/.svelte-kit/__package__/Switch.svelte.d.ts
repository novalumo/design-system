import type { HTMLButtonAttributes } from 'svelte/elements';
type $$ComponentProps = Omit<HTMLButtonAttributes, 'children'> & {
    checked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
};
declare const Switch: import("svelte").Component<$$ComponentProps, {}, "checked">;
type Switch = ReturnType<typeof Switch>;
export default Switch;
