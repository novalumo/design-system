<script lang="ts">
  import type { HTMLAnchorAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** The app's logo and name at the top of the sidebar */
  let { class: className, children, ...rest }: HTMLAnchorAttributes & { href: string } = $props();
</script>

<a class={cx('nv-sidebar__brand', className as string)} {...rest}>{@render children?.()}</a>
