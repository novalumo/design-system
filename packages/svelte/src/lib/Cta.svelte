<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, ctaClass, type CtaTone } from '@novalumo/ui-core';

  /** CTA band: heading and lead. children are buttons on the right (below when narrow). Without tone, the brand gradient */
  let {
    title,
    lead,
    level = 2,
    tone = '',
    class: className,
    children,
    ...rest
  }: Omit<HTMLAttributes<HTMLElement>, 'title'> & { title: string; lead?: string; level?: 2 | 3; tone?: CtaTone } = $props();
</script>

<section class={cx(ctaClass(tone), className as string)} {...rest}><div class="nv-cta__text"><svelte:element this={level === 3 ? 'h3' : 'h2'} class="nv-heading nv-cta__title">{title}</svelte:element>{#if lead != null}<p class="nv-cta__lead">{lead}</p>{/if}</div>{@render children?.()}</section>
