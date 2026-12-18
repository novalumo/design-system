import type { HTMLTextareaAttributes } from 'svelte/elements';
import { type FieldOwn } from './field.js';
type $$ComponentProps = HTMLTextareaAttributes & FieldOwn;
declare const Textarea: import("svelte").Component<$$ComponentProps, {}, "value">;
type Textarea = ReturnType<typeof Textarea>;
export default Textarea;
