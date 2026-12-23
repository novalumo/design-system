import { render } from '@solidjs/web';
import { createSignal, flush } from 'solid-js';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Avatar, Dialog, Item, Switch, Tabs, TagInput } from '../src/index.ts';

// jsdom has no showModal or close
HTMLDialogElement.prototype.showModal = function () {
  this.setAttribute('open', '');
};
HTMLDialogElement.prototype.close = function () {
  this.removeAttribute('open');
  this.dispatchEvent(new Event('close'));
};

let dispose: (() => void) | undefined;
afterEach(() => {
  dispose?.();
  document.body.innerHTML = '';
});

const mount = (ui: () => Element) => {
  dispose = render(ui as never, document.body);
};

describe('操作', () => {
  it('Switch は押すと aria-checked が切り替わる', () => {
    const onCheckedChange = vi.fn<(checked: boolean) => void>();
    mount(() => (<Switch aria-label="通知" onCheckedChange={onCheckedChange} />) as Element);
    const sw = document.querySelector<HTMLButtonElement>('[role="switch"]')!;
    expect(sw.getAttribute('aria-checked')).toBe('false');
    sw.click();
    flush();
    expect(sw.getAttribute('aria-checked')).toBe('true');
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it('Tabs は矢印キーと End で選び直し、フォーカスも移す', () => {
    const onValueChange = vi.fn<(value: string) => void>();
    mount(
      () =>
        (
          <Tabs
            label="期間"
            items={[
              { value: 'd', label: '日' },
              { value: 'm', label: '月' },
              { value: 'y', label: '年' },
            ]}
            onValueChange={onValueChange}
          />
        ) as Element,
    );
    const [d, m, y] = document.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    d!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    flush();
    expect(m!.getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(m);
    m!.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    flush();
    expect(y!.getAttribute('aria-selected')).toBe('true');
    expect(y!.tabIndex).toBe(0);
    expect(d!.tabIndex).toBe(-1);
    expect(onValueChange).toHaveBeenLastCalledWith('y');
  });

  it('Dialog closes with its close button, and stays open while busy', () => {
    const [open, setOpen] = createSignal(true);
    const [busy, setBusy] = createSignal(true);
    mount(
      () =>
        (
          <Dialog open={open()} onClose={() => setOpen(false)} title="Log" closable busy={busy()}>
            text
          </Dialog>
        ) as Element,
    );
    flush();
    const dialog = document.querySelector('dialog')!;
    const close = document.querySelector<HTMLButtonElement>('.nv-dialog__close')!;
    expect(dialog.open).toBe(true);
    expect(close.disabled).toBe(true);
    setBusy(false);
    flush();
    close.click();
    flush();
    expect(dialog.open).toBe(false);
    expect(open()).toBe(false);
  });

  it('Item with onPress is a button', () => {
    const onPress = vi.fn<() => void>();
    mount(() => (<Item title="Stretch" onPress={onPress} />) as Element);
    document.querySelector<HTMLButtonElement>('.nv-item__link')!.click();
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('Avatar shows the first letter when the picture fails', () => {
    mount(() => (<Avatar src="/gone.png" name="noba" />) as Element);
    document.querySelector('img')?.dispatchEvent(new Event('error'));
    flush();
    const avatar = document.querySelector('.nv-avatar')!;
    expect(avatar.textContent).toBe('N');
    expect(avatar.getAttribute('aria-label')).toBe('noba');
  });

  it('TagInput reports the pending text and follows normalize', () => {
    const onPendingChange = vi.fn<(text: string) => void>();
    const onValueChange = vi.fn<(value: string[]) => void>();
    mount(
      () =>
        (
          <TagInput
            aria-label="Tags"
            normalize={(tags) => tags.map((t) => t.toLowerCase())}
            onPendingChange={onPendingChange}
            onValueChange={onValueChange}
          />
        ) as Element,
    );
    flush();
    const input = document.querySelector('input')!;
    input.value = 'React';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    expect(onPendingChange).toHaveBeenLastCalledWith('React');
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    expect(onValueChange).toHaveBeenLastCalledWith(['react']);
  });
});
