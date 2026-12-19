<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** The footer's logo, description and social links */
  let { class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> = $props();
</script>

<div class={cx('nv-footer__brand', className as string)} {...rest}>{@render children?.()}</div>
