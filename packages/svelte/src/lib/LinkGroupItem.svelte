<script lang="ts">
  import type { HTMLAnchorAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** One LinkGroup row. description is small text underneath */
  let { current = false, description, class: className, children, ...rest }: HTMLAnchorAttributes & { current?: boolean; description?: string } = $props();
</script>

<li><a class={cx('nv-linkgroup__link', className as string)} aria-current={current ? 'page' : undefined} {...rest}><span>{@render children?.()}</span>{#if description}<span class="nv-linkgroup__desc">{description}</span>{/if}</a></li>
