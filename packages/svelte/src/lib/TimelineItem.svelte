<script lang="ts">
  import type { HTMLLiAttributes } from 'svelte/elements';
  import { cx, dotClass, type DotTone } from '@novalumo/ui-core';

  /** One timeline entry: a dot, date, heading and body (children) joined by a vertical line. time is the displayed date, datetime the time element's value */
  let {
    title,
    time,
    datetime,
    tone = '',
    class: className,
    children,
    ...rest
  }: Omit<HTMLLiAttributes, 'title'> & { title: string; time?: string; datetime?: string; tone?: DotTone } = $props();
</script>

<li class={cx('nv-timeline__item', className as string)} {...rest}><span class={dotClass(tone)} aria-hidden="true"></span>{#if time != null}<time class="nv-meta" {datetime}>{time}</time>{/if}<p class="nv-timeline__title">{title}</p><div class="nv-timeline__body">{@render children?.()}</div></li>
