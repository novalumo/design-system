<script lang="ts">
  import { useMessages } from './locale.js';
  import type { HTMLDialogAttributes } from 'svelte/elements';
  import { bindCommand, commandHTML, cx, type CommandItem } from '@novalumo/ui-core';

  type Props = Omit<HTMLDialogAttributes, 'open' | 'children'> & {
    items: CommandItem[];
    /** bind:open で開閉する */
    open?: boolean;
    label?: string;
    inputLabel?: string;
    placeholder?: string;
    emptyText?: string;
    /** Ctrl・⌘ と一緒に押すと開け閉めするキー（例: k） */
    hotkey?: string;
    glass?: boolean;
    /** 項目を選んだとき（value） */
    onValueChange?: (value: string) => void;
  };

  const t = useMessages();
  /**
   * コマンドパレット: 打って絞り込み、上下で移り Enter・クリックで操作を選ぶダイアログ。選ぶと閉じる。
   * hotkey="k" で Ctrl・⌘＋K でも開け閉めする。中身は core が描く
   */
  let {
    id,
    items,
    open = $bindable(false),
    label = t.commands,
    inputLabel,
    placeholder,
    emptyText,
    hotkey,
    glass = true,
    onValueChange,
    class: className,
    onclose,
    ...rest
  }: Props = $props();
  const auto = $props.id();
  const cid = $derived(id ?? `nv-${auto}`);
  const html = $derived(commandHTML({ id: cid, items, label, inputLabel, placeholder, emptyText, locale: t.locale }));
  let el: HTMLDialogElement | undefined = $state();
  $effect(() => {
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  });
  $effect(() => {
    if (!el) return;
    const root = el;
    const off = bindCommand(root);
    const onChange = (e: Event) => onValueChange?.((e as CustomEvent<{ value: string }>).detail.value);
    root.addEventListener('nv-change', onChange);
    return () => {
      off();
      root.removeEventListener('nv-change', onChange);
    };
  });
</script>

<!-- 中身は core が作る HTML（ラベルなどは core がエスケープする） -->
<dialog
  bind:this={el}
  id={cid}
  class={cx('nv-command', glass && 'nv-glass', className as string)}
  aria-label={label}
  data-nv-hotkey={hotkey}
  onclose={(e) => {
    open = false;
    onclose?.(e);
  }}
  {...rest}>{@html html}</dialog>
