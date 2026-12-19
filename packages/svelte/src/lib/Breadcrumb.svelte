<script lang="ts">
  import { useMessages } from './locale.js';
  import type { HTMLAttributes } from 'svelte/elements';

  export type BreadcrumbItem = { label: string; href?: string };
  const t = useMessages();
  /** Breadcrumbs. The last item is the current page */
  let { items, label = t.breadcrumb, ...rest }: HTMLAttributes<HTMLElement> & { items: BreadcrumbItem[]; label?: string } = $props();
</script>

<nav aria-label={label} {...rest}><ol class="nv-breadcrumb">{#each items as item, i}<li aria-current={i === items.length - 1 ? 'page' : undefined}>{#if item.href && i !== items.length - 1}<a class="nv-link" href={item.href}>{item.label}</a>{:else}{item.label}{/if}</li>{/each}</ol></nav>
