<script lang="ts">
  import { useMessages } from './locale.js';
  import type { HTMLDialogAttributes } from 'svelte/elements';
  import { buttonClass, cx, drawerClass, isBackdropClick, type DrawerPlacement } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';

  type Props = Omit<HTMLDialogAttributes, 'open' | 'title'> & {
    /** Opened and closed with bind:open */
    open?: boolean;
    title: string;
    /** end (from the right, the default), start (from the left), bottom (from the bottom) or full (a full-screen menu) */
    placement?: DrawerPlacement;
    glass?: boolean;
    /** Accessible name of the close button */
    closeLabel?: string;
  };
  const t = useMessages();
  /** Drawer. Opens a native <dialog> with showModal(). Closed by the close button, Esc or the backdrop */
  let { open = $bindable(false), title, placement = 'end', glass = true, closeLabel = t.close, class: className, children, onclose, onclick, ...rest }: Props = $props();
  let el: HTMLDialogElement | undefined = $state();
  const uid = $props.id();
  const titleId = `nv-${uid}-title`;
  $effect(() => {
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  });
</script>

<dialog
  bind:this={el}
  class={cx(drawerClass(placement, glass), className as string)}
  aria-labelledby={titleId}
  onclose={(e) => {
    open = false;
    onclose?.(e);
  }}
  onclick={(e) => {
    onclick?.(e);
    if (el && isBackdropClick(el, e)) el.close();
  }}
  {...rest}><div class="nv-drawer__head"><h2 class="nv-drawer__title" id={titleId}>{title}</h2><button type="button" class={buttonClass({ variant: 'ghost', iconOnly: true })} aria-label={closeLabel} onclick={() => el?.close()}><Icon name="close" /></button></div><div class="nv-drawer__body">{@render children?.()}</div></dialog>
