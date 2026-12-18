import type { HTMLSelectAttributes } from 'svelte/elements';
import { type FieldOwn } from './field.js';
export type SelectOption = {
    value: string;
    label: string;
    disabled?: boolean;
};
type $$ComponentProps = HTMLSelectAttributes & FieldOwn & {
    options?: SelectOption[];
};
declare const Select: import("svelte").Component<$$ComponentProps, {}, "value">;
type Select = ReturnType<typeof Select>;
export default Select;
