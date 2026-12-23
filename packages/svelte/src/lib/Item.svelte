<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLLiAttributes } from 'svelte/elements';
  import { cx, itemClass } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';
  import { useMessages } from './locale.js';

  type Props = Omit<HTMLLiAttributes, 'title'> & {
    title: string;
    /** Makes the whole row open this link (the actions stay pressable) */
    href?: string;
    /** Makes the whole row a button */
    onPress?: () => void;
    /** With onPress, the row can't be pressed */
    disabled?: boolean;
    /** Finished: a check takes the place of media */
    done?: boolean;
    /** Text after the title that tells screen readers it is finished */
    doneLabel?: string;
    /** The reader's own row, or the one being shown (aria-current) */
    current?: boolean;
    /** The figure on the right (points, a count) */
    value?: string | number | Snippet;
    /** Source, date and so on, under the title */
    meta?: string | Snippet;
    /** A thumbnail or icon on the left */
    media?: Snippet;
    /** Buttons on the right */
    actions?: Snippet;
  };

  const t = useMessages();
  /** One row of an ItemList. children go under the title and meta (tags and so on) */
  let { title, href, onPress, disabled, done = false, doneLabel = t.done, current, value, meta, media, actions, class: className, children, ...rest }: Props = $props();
</script>

{#snippet text()}{title}{#if done}<span class="nv-visually-hidden">{doneLabel}</span>{/if}{/snippet}
<li class={cx(itemClass(done), className as string)} aria-current={current ? 'true' : undefined} {...rest}>{#if done}<span class="nv-item__media"><Icon name="check" /></span>{:else if media}<span class="nv-item__media">{@render media()}</span>{/if}<div class="nv-item__body"><p class="nv-item__title">{#if href != null}<a class="nv-item__link" {href}>{@render text()}</a>{:else if onPress}<button type="button" class="nv-item__link" {disabled} onclick={() => onPress()}>{@render text()}</button>{:else}{@render text()}{/if}</p>{#if meta != null}<p class="nv-meta">{#if typeof meta === 'function'}{@render meta()}{:else}{meta}{/if}</p>{/if}{@render children?.()}</div>{#if value != null}<span class="nv-item__value">{#if typeof value === 'function'}{@render value()}{:else}{value}{/if}</span>{/if}{#if actions}<div class="nv-item__actions">{@render actions()}</div>{/if}</li>
