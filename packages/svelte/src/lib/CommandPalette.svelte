<script lang="ts">
  import { useMessages } from './locale.js';
  import type { HTMLDialogAttributes } from 'svelte/elements';
  import { bindCommand, commandHTML, cx, type CommandItem } from '@novalumo/ui-core';

  type Props = Omit<HTMLDialogAttributes, 'open' | 'children'> & {
    items: CommandItem[];
    /** Opened and closed with bind:open */
    open?: boolean;
    label?: string;
    inputLabel?: string;
    placeholder?: string;
    emptyText?: string;
    /** Key that toggles it together with Ctrl/⌘ (for example k) */
    hotkey?: string;
    glass?: boolean;
    /** When an item is chosen (value) */
    onValueChange?: (value: string) => void;
  };

  const t = useMessages();
  /**
   * Command palette: a dialog to filter by typing, move with Up/Down and pick an action with Enter or a click. Choosing closes it.
   * With hotkey="k", Ctrl/⌘+K also toggles it. core draws the contents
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

<!-- The contents are HTML built by core (core escapes labels and the like) -->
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
