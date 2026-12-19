<script lang="ts">
  import type { HTMLAnchorAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** Logo and site name at the left of the navbar */
  let { class: className, children, ...rest }: HTMLAnchorAttributes = $props();
</script>

<a class={cx('nv-navbar__brand', className as string)} {...rest}>{@render children?.()}</a>
