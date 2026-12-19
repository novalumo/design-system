<script lang="ts">
  import type { HTMLAnchorAttributes } from 'svelte/elements';
  import { cx, socialLabels, socialPaths, type SocialNetwork } from '@novalumo/ui-core';

  /** Social icon link. Without label, the service name is announced */
  let { network, label, class: className, ...rest }: Omit<HTMLAnchorAttributes, 'children'> & { network: SocialNetwork; label?: string } = $props();
</script>

<li><a class={cx('nv-social__link', className as string)} aria-label={label ?? socialLabels[network]} {...rest}><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d={socialPaths[network]} fill="currentColor" /></svg></a></li>
