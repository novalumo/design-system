import type { Snippet } from 'svelte';
type Props = {
    controlId: string;
    label: string;
    required?: boolean | null;
    requiredLabel: string;
    hint?: string;
    hintId?: string;
    error?: string;
    errorId?: string;
    class?: string;
    children: Snippet;
};
declare const FieldFrame: import("svelte").Component<Props, {}, "">;
type FieldFrame = ReturnType<typeof FieldFrame>;
export default FieldFrame;
