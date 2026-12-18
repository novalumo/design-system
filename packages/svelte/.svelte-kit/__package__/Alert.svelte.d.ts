import type { HTMLAttributes } from 'svelte/elements';
import { type AlertVariant } from '@novalumo/ui-core';
type $$ComponentProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
    variant?: AlertVariant;
    title: string;
};
declare const Alert: import("svelte").Component<$$ComponentProps, {}, "">;
type Alert = ReturnType<typeof Alert>;
export default Alert;
