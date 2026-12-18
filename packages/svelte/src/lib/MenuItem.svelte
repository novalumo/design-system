<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  let { class: className, children, ...rest }: HTMLButtonAttributes = $props();
</script>

<button type="button" role="menuitem" class={cx('nv-menu__item', className as string)} {...rest}>{@render children?.()}</button>
