<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLDialogAttributes } from 'svelte/elements';
  import { bindDialog, buttonClass, cx, dialogClass } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';
  import { useMessages } from './locale.js';

  type Props = Omit<HTMLDialogAttributes, 'open' | 'title'> & {
    /** Opened and closed with bind:open */
    open?: boolean;
    title: string;
    /** Buttons along the bottom */
    actions?: Snippet;
    glass?: boolean;
    /** Confirmation of an action that can't be undone (role="alertdialog") */
    alert?: boolean;
    /** Adds a close button next to the title, and a click on the backdrop closes it */
    closable?: boolean;
    /** Accessible name of the close button */
    closeLabel?: string;
    /** While true nothing closes it (Esc, the close button, the backdrop) */
    busy?: boolean;
    /** Fills the screen, for doing one thing at a time */
    full?: boolean;
  };

  const t = useMessages();
  /** Dialog. Opens a native <dialog> with showModal() (the browser handles focus trapping and Esc). To start afresh each time, render children only while open */
  let { open = $bindable(false), title, actions, glass = true, alert = false, closable = false, closeLabel = t.close, busy = false, full = false, class: className, children, onclose, ...rest }: Props = $props();
  let el: HTMLDialogElement | undefined = $state();
  const uid = $props.id();
  const titleId = `nv-${uid}-title`;
  $effect(() => (el ? bindDialog(el) : undefined));
  $effect(() => {
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  });
</script>

{#snippet heading()}<h2 class="nv-dialog__title" id={titleId}>{title}</h2>{/snippet}
<dialog
  bind:this={el}
  role={alert ? 'alertdialog' : undefined}
  class={cx(dialogClass({ glass, full }), className as string)}
  aria-labelledby={titleId}
  aria-busy={busy ? 'true' : undefined}
  data-nv-closable={closable ? '' : undefined}
  onclose={(e) => {
    open = false;
    onclose?.(e);
  }}
  {...rest}>{#if closable}<div class="nv-dialog__head">{@render heading()}<button type="button" class={cx(buttonClass({ variant: 'ghost', iconOnly: true }), 'nv-dialog__close')} aria-label={closeLabel} disabled={busy}><Icon name="close" /></button></div>{:else}{@render heading()}{/if}{#if full}<div class="nv-dialog__body">{@render children?.()}</div>{:else}{@render children?.()}{/if}{#if actions}<div class="nv-dialog__actions">{@render actions()}</div>{/if}</dialog>
