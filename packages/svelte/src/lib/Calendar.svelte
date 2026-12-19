<script lang="ts">
  import { useMessages } from './locale.js';
  import type { HTMLAttributes } from 'svelte/elements';
  import { bindCalendar, calendarHTML, cx } from '@novalumo/ui-core';

  type Props = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
    /** 選んでいる日（YYYY-MM-DD、bind:value） */
    value?: string;
    /** 最初に出す月（YYYY-MM） */
    month?: string;
    min?: string;
    max?: string;
    /** 今日（YYYY-MM-DD）。省くと端末の今日 */
    today?: string;
    label?: string;
    prevLabel?: string;
    nextLabel?: string;
    /** 日を選んだとき */
    onValueChange?: (value: string) => void;
  };

  const t = useMessages();
  /** カレンダー: 月の表から日を選ぶ。中身は core が描き、月を送るときも core が描き直す */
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

<!-- 中身は core が作る HTML（日付と、渡したラベルだけから作る） -->
<div bind:this={el} id={cid} class={cx('nv-calendar', className as string)} role="group" aria-label={label} data-nv-value={value} data-nv-month={month} data-nv-min={min} data-nv-max={max} data-nv-today={today} data-nv-prev-label={prevLabel} data-nv-next-label={nextLabel} data-nv-locale={t.locale} {...rest}>{@html html}</div>
