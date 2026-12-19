<script lang="ts">
  import { cx } from '@novalumo/ui-core';

  /** Toolbar separator */
  let { class: className }: { class?: string } = $props();
</script>

<div role="separator" aria-orientation="vertical" class={cx('nv-toolbar__sep', className)}></div>
