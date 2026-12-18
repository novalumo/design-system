<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /**
   * スイッチ（押すとすぐ反映される設定）。名前は aria-label か aria-labelledby で付ける。
   * bind:checked で値を受け渡す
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
