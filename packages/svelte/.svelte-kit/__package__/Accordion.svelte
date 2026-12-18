<script lang="ts">
  import type { HTMLDetailsAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** 開閉。<details> と <summary> だけで動く */
  let { summary, class: className, children, ...rest }: HTMLDetailsAttributes & { summary: string } = $props();
</script>

<details class={cx('nv-accordion', className as string)} {...rest}><summary>{summary}</summary><div>{@render children?.()}</div></details>
