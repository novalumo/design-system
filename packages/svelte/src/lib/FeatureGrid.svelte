<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, featureGridClass } from '@novalumo/ui-core';

  /** Lists features. The number of columns follows the container width. divided separates them with hairlines */
  let { divided = false, class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> & { divided?: boolean } = $props();
</script>

<div class={cx(featureGridClass(divided), className as string)} {...rest}>{@render children?.()}</div>
