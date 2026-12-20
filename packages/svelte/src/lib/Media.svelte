<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, mediaClass, type MediaRatio } from '@novalumo/ui-core';

  /** Media: a frame for an image or video (put the img inside). ratio is the shape; decor adds the small dot on the edge */
  let {
    ratio = 'wide',
    decor = false,
    class: className,
    children,
    ...rest
  }: HTMLAttributes<HTMLDivElement> & { ratio?: MediaRatio; decor?: boolean } = $props();
</script>

<div class={cx(mediaClass({ ratio, decor }), className as string)} {...rest}>{@render children?.()}</div>
