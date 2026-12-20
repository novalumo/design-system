<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { bandClass, cx, type BandTone } from '@novalumo/ui-core';

  /** Band: a rounded block of colour that sets a section apart. tone="ink" is dark and switches the components inside to their dark look */
  let { tone = 'muted', class: className, children, ...rest }: HTMLAttributes<HTMLElement> & { tone?: BandTone } = $props();
</script>

<section class={cx(bandClass(tone), className as string)} data-theme={tone === 'ink' ? 'dark' : undefined} {...rest}>{@render children?.()}</section>
