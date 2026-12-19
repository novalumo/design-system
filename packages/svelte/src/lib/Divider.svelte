<script lang="ts">
  import { cx } from '@novalumo/ui-core';

  /** 区切り線。label で真ん中に文字 */
  let { label, class: className }: { label?: string; class?: string } = $props();
</script>

{#if label}<div role="separator" class={cx('nv-divider nv-divider--label', className)}><span>{label}</span></div>{:else}<hr class={cx('nv-divider', className)} />{/if}
