<script lang="ts">
  import { useMessages } from './locale.js';
  import type { HTMLAttributes } from 'svelte/elements';
  import { bindCalendar, calendarHTML, cx } from '@novalumo/ui-core';

  type Props = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
    /** The chosen day (YYYY-MM-DD, bind:value) */
    value?: string;
    /** The first month to show (YYYY-MM) */
    month?: string;
    min?: string;
    max?: string;
    /** Today (YYYY-MM-DD). Defaults to the device's today */
    today?: string;
    label?: string;
    prevLabel?: string;
    nextLabel?: string;
    /** When a day is chosen */
    onValueChange?: (value: string) => void;
  };

  const t = useMessages();
  /** Calendar: pick a day from a month grid. core draws the contents and redraws them when the month changes */
  let { id, value = $bindable(), month, min, max, today, label = t.date, prevLabel, nextLabel, onValueChange, class: className, ...rest }: Props = $props();
  const auto = $props.id();
  const cid = $derived(id ?? `nv-${auto}`);
  const html = $derived(calendarHTML({ id: cid, value, month, min, max, today, prevLabel, nextLabel, locale: t.locale }));
  let el: HTMLDivElement | undefined = $state();
  $effect(() => {
    if (!el) return;
    const root = el;
    const off = bindCalendar(root);
    const onChange = (e: Event) => {
      value = (e as CustomEvent<{ value: string }>).detail.value;
      onValueChange?.(value);
    };
    root.addEventListener('nv-change', onChange);
    return () => {
      off();
      root.removeEventListener('nv-change', onChange);
    };
  });
</script>

<!-- The contents are HTML built by core (only from dates and the labels passed in) -->
<div bind:this={el} id={cid} class={cx('nv-calendar', className as string)} role="group" aria-label={label} data-nv-value={value} data-nv-month={month} data-nv-min={min} data-nv-max={max} data-nv-today={today} data-nv-prev-label={prevLabel} data-nv-next-label={nextLabel} data-nv-locale={t.locale} {...rest}>{@html html}</div>
