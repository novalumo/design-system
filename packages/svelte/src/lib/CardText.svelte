<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  let { class: className, children, ...rest }: HTMLAttributes<HTMLParagraphElement> = $props();
</script>

<p class={cx('nv-card__text', className as string)} {...rest}>{@render children?.()}</p>
