<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements';
  import { iconPaths, type IconName } from '@novalumo/ui-core';

  /** 線のアイコン（飾り。意味は隣の文字か aria-label で伝える） */
  let { name, ...rest }: SVGAttributes<SVGSVGElement> & { name: IconName } = $props();
</script>

<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...rest}><path d={iconPaths[name]} fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /></svg>
