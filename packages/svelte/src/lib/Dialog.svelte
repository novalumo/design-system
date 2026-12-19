<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLDialogAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  type Props = Omit<HTMLDialogAttributes, 'open' | 'title'> & {
    /** bind:open で開閉する */
    open?: boolean;
    title: string;
    /** 下に並べるボタン */
    actions?: Snippet;
    glass?: boolean;
    /** 取り消せない操作の確認（role="alertdialog"） */
    alert?: boolean;
  };
  /** ダイアログ。ネイティブの <dialog> を showModal() で開く（フォーカスの閉じ込めと Esc はブラウザが行う） */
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
