<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { bindToc, cx, tocHTML, type TocItem } from '@novalumo/ui-core';

  type Props = Omit<HTMLAttributes<HTMLElement>, 'children' | 'title'> & {
    items: TocItem[];
    /** Name of the nav */
    label: string;
    /** Visible title */
    title?: string;
    /** Make it collapsible (for placing before the content on narrow screens) */
    collapsible?: boolean;
    /** With collapsible, start open. Defaults to true */
    open?: boolean;
  };

  /** Table of contents: links to headings on the page. The current heading follows scrolling with aria-current. core draws the contents */
  let { items, label, title, collapsible = false, open = true, class: className, ...rest }: Props = $props();
  const html = $derived(tocHTML(items, { label, title, collapsible, open }));
  let el: HTMLElement | undefined = $state();
  $effect(() => (el ? bindToc(el) : undefined));
</script>

<!-- The contents are HTML built by core (core escapes the text) -->
<nav bind:this={el} class={cx('nv-toc', className as string)} aria-label={label} {...rest}>{@html html}</nav>
