import type { HTMLAttributes } from 'svelte/elements';
export type BreadcrumbItem = {
    label: string;
    href?: string;
};
type $$ComponentProps = HTMLAttributes<HTMLElement> & {
    items: BreadcrumbItem[];
    label?: string;
};
declare const Breadcrumb: import("svelte").Component<$$ComponentProps, {}, "">;
type Breadcrumb = ReturnType<typeof Breadcrumb>;
export default Breadcrumb;
