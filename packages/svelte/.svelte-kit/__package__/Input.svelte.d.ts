import type { HTMLInputAttributes } from 'svelte/elements';
import { type FieldOwn } from './field.js';
type $$ComponentProps = HTMLInputAttributes & FieldOwn;
declare const Input: import("svelte").Component<$$ComponentProps, {}, "value">;
type Input = ReturnType<typeof Input>;
export default Input;
