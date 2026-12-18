import type { HTMLInputAttributes } from 'svelte/elements';
type $$ComponentProps = Omit<HTMLInputAttributes, 'type'> & {
    label: string;
    group?: unknown;
};
declare const Radio: import("svelte").Component<$$ComponentProps, {}, "group">;
type Radio = ReturnType<typeof Radio>;
export default Radio;
