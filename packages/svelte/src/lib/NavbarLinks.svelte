<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  let { class: className, children, ...rest }: HTMLAttributes<HTMLUListElement> = $props();
</script>

<ul class={cx('nv-navbar__links', className as string)} {...rest}>{@render children?.()}</ul>
