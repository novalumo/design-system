<script lang="ts">
  import { cx, dotClass, type DotTone } from '@novalumo/ui-core';

  /** 点。色は必ず隣の文字と一緒に使う */
  let { tone = '', class: className }: { tone?: DotTone; class?: string } = $props();
</script>

<span class={cx(dotClass(tone), className)} aria-hidden="true"></span>
