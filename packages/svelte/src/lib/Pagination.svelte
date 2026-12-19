<script lang="ts">
  import { useMessages } from './locale.js';
  import type { HTMLAttributes } from 'svelte/elements';
  import { paginationItems, paginationSteps } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';

  type Props = HTMLAttributes<HTMLElement> & {
    current: number;
    total: number;
    /** Builds the link target from a page number */
    href: (page: number) => string;
    label?: string;
    /** The “Page n” label for screen readers */
    pageLabel?: (page: number) => string;
    /** Shows round previous and next arrows at both ends, faded and disabled on the first and last pages */
    prevNext?: boolean;
    prevLabel?: string;
    nextLabel?: string;
  };
  const t = useMessages();
  /** Pagination, with gaps collapsed into “…” */
  let {
    current,
    total,
    href,
    label = t.pagination,
    pageLabel = t.page,
    prevNext = false,
    prevLabel = t.prevPage,
    nextLabel = t.nextPage,
    ...rest
  }: Props = $props();
  const steps = $derived(paginationSteps(current, total));
</script>

<nav aria-label={label} {...rest}><ol class="nv-pagination">{#if prevNext}{#if steps.prev}<li><a class="nv-pagination__prev" href={href(steps.prev)} rel="prev" aria-label={prevLabel}><Icon name="arrow" /></a></li>{:else}<li aria-hidden="true"><span class="nv-pagination__prev"><Icon name="arrow" /></span></li>{/if}{/if}{#each paginationItems(current, total) as item (item.type === 'gap' ? item.key : item.page)}<li>{#if item.type === 'gap'}<span aria-hidden="true">…</span>{:else}<a href={href(item.page)} aria-current={item.current ? 'page' : undefined} aria-label={pageLabel(item.page)}>{item.page}</a>{/if}</li>{/each}{#if prevNext}{#if steps.next}<li><a class="nv-pagination__next" href={href(steps.next)} rel="next" aria-label={nextLabel}><Icon name="arrow" /></a></li>{:else}<li aria-hidden="true"><span class="nv-pagination__next"><Icon name="arrow" /></span></li>{/if}{/if}</ol></nav>
