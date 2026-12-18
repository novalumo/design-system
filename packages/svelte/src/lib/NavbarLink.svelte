<script lang="ts">
  import type { HTMLAnchorAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  let { current = false, class: className, children, ...rest }: HTMLAnchorAttributes & { current?: boolean } = $props();
</script>

<li><a class={cx('nv-navbar__link', className as string)} aria-current={current ? 'page' : undefined} {...rest}>{@render children?.()}</a></li>
