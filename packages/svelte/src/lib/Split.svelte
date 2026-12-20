<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, splitClass } from '@novalumo/ui-core';

  /** Split: two children side by side (text and Media), stacked when narrow. reverse puts the second child on the left */
  let { reverse = false, class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { reverse?: boolean } = $props();
</script>

<div class={cx(splitClass(reverse), className as string)} {...rest}><div class="nv-split__inner">{@render children?.()}</div></div>
