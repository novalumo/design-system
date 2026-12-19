<script lang="ts">
  import { cx } from '@novalumo/ui-core';

  /** Divider. label puts text in the middle */
  let { label, class: className }: { label?: string; class?: string } = $props();
</script>

{#if label}<div role="separator" class={cx('nv-divider nv-divider--label', className)}><span>{label}</span></div>{:else}<hr class={cx('nv-divider', className)} />{/if}
