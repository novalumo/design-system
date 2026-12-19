<script lang="ts">
  import { cx, dotClass, type DotTone } from '@novalumo/ui-core';

  /** Dot. Colour always goes with adjacent text */
  let { tone = '', class: className }: { tone?: DotTone; class?: string } = $props();
</script>

<span class={cx(dotClass(tone), className)} aria-hidden="true"></span>
