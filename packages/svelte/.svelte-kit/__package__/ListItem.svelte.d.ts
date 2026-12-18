import type { HTMLAnchorAttributes } from 'svelte/elements';
type $$ComponentProps = Omit<HTMLAnchorAttributes, 'title'> & {
    href: string;
    title: string;
    meta?: string | import('svelte').Snippet;
};
declare const ListItem: import("svelte").Component<$$ComponentProps, {}, "">;
type ListItem = ReturnType<typeof ListItem>;
export default ListItem;
