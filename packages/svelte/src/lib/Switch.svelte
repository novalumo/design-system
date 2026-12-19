<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /**
   * Switch (a setting that applies immediately). Name it with aria-label or aria-labelledby.
   * bind:checked passes the value
   */
  let { checked = $bindable(false), onCheckedChange, onclick, class: className, ...rest }: Omit<HTMLButtonAttributes, 'children'> & { checked?: boolean; onCheckedChange?: (checked: boolean) => void } = $props();
</script>

<button
  type="button"
  role="switch"
  aria-checked={checked}
  class={cx('nv-switch', className as string)}
  onclick={(e) => {
    onclick?.(e);
    if (e.defaultPrevented) return;
    checked = !checked;
    onCheckedChange?.(checked);
  }}
  {...rest}
></button>
