<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx, gaugeAttrs, gaugeClass, gaugeHTML, gaugePercent, type GaugeOptions, type GaugeTone } from '@novalumo/ui-core';

  type Props = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & GaugeOptions & { tone?: GaugeTone };
  /** Gauge: a surface that fills up towards a limit (time spent, storage used). core draws the contents */
  let { value, max, label, text, note, tone, class: className, style, ...rest }: Props = $props();
  const o = $derived({ value, max, label, text, note });
</script>

<!-- The contents are HTML built by core (core escapes the text) -->
<div {...gaugeAttrs(o)} class={cx(gaugeClass(tone), className as string)} style={[`--value: ${gaugePercent(value, max)}`, style].filter(Boolean).join('; ')} {...rest}>{@html gaugeHTML(o)}</div>
