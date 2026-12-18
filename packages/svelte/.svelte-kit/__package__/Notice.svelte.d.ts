import type { HTMLAnchorAttributes } from 'svelte/elements';
import { type DotTone } from '@novalumo/ui-core';
type $$ComponentProps = HTMLAnchorAttributes & {
    href: string;
    tone?: DotTone;
    more?: string;
};
declare const Notice: import("svelte").Component<$$ComponentProps, {}, "">;
type Notice = ReturnType<typeof Notice>;
export default Notice;
