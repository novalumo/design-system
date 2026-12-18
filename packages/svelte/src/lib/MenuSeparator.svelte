<script lang="ts">
  import { cx } from '@novalumo/ui-core';

  let { class: className }: { class?: string } = $props();
</script>

<div role="separator" class={cx('nv-menu__sep', className)}></div>
