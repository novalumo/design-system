<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLDialogAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  type Props = Omit<HTMLDialogAttributes, 'open' | 'title'> & {
    /** Opened and closed with bind:open */
    open?: boolean;
    title: string;
    /** Buttons along the bottom */
    actions?: Snippet;
    glass?: boolean;
    /** Confirmation of an action that can't be undone (role="alertdialog") */
    alert?: boolean;
  };
  /** Dialog. Opens a native <dialog> with showModal() (the browser handles focus trapping and Esc) */
  let { open = $bindable(false), title, actions, glass = true, alert = false, class: className, children, onclose, ...rest }: Props = $props();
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
  role={alert ? 'alertdialog' : undefined}
  class={cx('nv-dialog', glass && 'nv-glass', className as string)}
  aria-labelledby={titleId}
  onclose={(e) => {
    open = false;
    onclose?.(e);
  }}
  {...rest}><h2 class="nv-dialog__title" id={titleId}>{title}</h2>{@render children?.()}{#if actions}<div class="nv-dialog__actions">{@render actions()}</div>{/if}</dialog>
