<script lang="ts">
  import type { HTMLAnchorAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** ナビの左端のロゴ・サイト名 */
  let { class: className, children, ...rest }: HTMLAnchorAttributes = $props();
</script>

<a class={cx('nv-navbar__brand', className as string)} {...rest}>{@render children?.()}</a>
