<script lang="ts">
  import type { HTMLAnchorAttributes, HTMLAttributes } from 'svelte/elements';
  import { cx, type DotTone } from '@novalumo/ui-core';
  import Dot from './Dot.svelte';

  /** Tag: a dot plus words, the only way to show category and state. With href it becomes a link (to a tag listing) */
  let { tone = '', class: className, children, ...rest }: (HTMLAttributes<HTMLSpanElement> | HTMLAnchorAttributes) & { tone?: DotTone } = $props();
</script>

{#if typeof (rest as HTMLAnchorAttributes).href === 'string'}<a class={cx('nv-tag', className as string)} {...rest as HTMLAnchorAttributes}><Dot {tone} />{@render children?.()}</a>{:else}<span class={cx('nv-tag', className as string)} {...rest as HTMLAttributes<HTMLSpanElement>}><Dot {tone} />{@render children?.()}</span>{/if}
