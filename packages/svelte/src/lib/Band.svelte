<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { bandClass, cx, type BandTone } from '@novalumo/ui-core';

  /** Band: a rounded block of colour that sets a section apart. tone="ink" is dark and switches the components inside to their dark look. bleed runs edge to edge with the content aligned to the page width */
  let { tone = 'muted', bleed = false, class: className, children, ...rest }: HTMLAttributes<HTMLElement> & { tone?: BandTone; bleed?: boolean } = $props();
</script>

<section class={cx(bandClass(tone, bleed), className as string)} data-theme={tone === 'ink' ? 'dark' : undefined} {...rest}>{@render children?.()}</section>
