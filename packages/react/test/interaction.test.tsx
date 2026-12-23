// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useState } from 'react';
import { Avatar, Dialog, Item, ItemList, Switch, TagInput, Tabs, Tree } from '../src/index.ts';
import { treeItems } from '../../../test/parity/cases.ts';

afterEach(cleanup);

// jsdom has no showModal or close
HTMLDialogElement.prototype.showModal = function () {
  this.setAttribute('open', '');
};
HTMLDialogElement.prototype.close = function () {
  this.removeAttribute('open');
  this.dispatchEvent(new Event('close'));
};

describe('操作', () => {
  it('Switch は押すと aria-checked が切り替わる', () => {
    const onCheckedChange = vi.fn<(checked: boolean) => void>();
    render(<Switch aria-label="通知" onCheckedChange={onCheckedChange} />);
    const sw = screen.getByRole('switch', { name: '通知' });
    expect(sw.getAttribute('aria-checked')).toBe('false');
    fireEvent.click(sw);
    expect(sw.getAttribute('aria-checked')).toBe('true');
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it('Tabs は矢印キーと End で選び直し、フォーカスも移す', () => {
    const onValueChange = vi.fn<(value: string) => void>();
    render(
      <Tabs
        label="期間"
        items={[
          { value: 'd', label: '日' },
          { value: 'm', label: '月' },
          { value: 'y', label: '年' },
        ]}
        onValueChange={onValueChange}
      />,
    );
    const [d, m, y] = screen.getAllByRole('tab');
    fireEvent.keyDown(d!, { key: 'ArrowRight' });
    expect(m!.getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(m);
    fireEvent.keyDown(m!, { key: 'End' });
    expect(y!.getAttribute('aria-selected')).toBe('true');
    expect(y!.tabIndex).toBe(0);
    expect(d!.tabIndex).toBe(-1);
    expect(onValueChange).toHaveBeenLastCalledWith('y');
  });

  it('Tree は選ぶと onValueChange を呼び、値が変わっても開いた段を閉じない', () => {
    function App() {
      const [value, setValue] = useState('src/tree.ts');
      return <Tree label="ファイル" items={treeItems} value={value} onValueChange={setValue} />;
    }
    render(<App />);
    const docs = screen.getByText('docs').closest<HTMLElement>('[role="treeitem"]')!;
    fireEvent.click(screen.getByText('docs'));
    expect(docs.getAttribute('aria-expanded')).toBe('true');
    fireEvent.click(screen.getByText('index.ts'));
    expect(screen.getByText('index.ts').closest('[role="treeitem"]')!.getAttribute('aria-selected')).toBe('true');
    expect(docs.getAttribute('aria-expanded')).toBe('true');
  });

  it('TagInput calls onValueChange and follows a value set from outside', () => {
    let set: (v: string[]) => void = () => {};
    function App() {
      const [tags, setTags] = useState(['design']);
      set = setTags;
      return <TagInput label="Tags" id="tags" value={tags} onValueChange={setTags} suggestions={['react']} />;
    }
    const { container } = render(<App />);
    const input = screen.getByLabelText('Tags');
    const tags = () => [...container.querySelectorAll('.nv-taginput__tag')].map((li) => li.firstChild!.textContent);
    fireEvent.change(input, { target: { value: 'later' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(tags()).toEqual(['design', 'later']);
    fireEvent.click(screen.getByRole('button', { name: 'Add react' }));
    expect(tags()).toEqual(['design', 'later', 'react']);
    act(() => set(['solo']));
    expect(tags()).toEqual(['solo']);
  });

  it('Dialog closes with its close button, and stays open while busy', () => {
    function App() {
      const [open, setOpen] = useState(true);
      const [busy, setBusy] = useState(true);
      return (
        <>
          <button type="button" onClick={() => setBusy(false)}>
            done
          </button>
          <Dialog open={open} onClose={() => setOpen(false)} title="Log" closable busy={busy}>
            text
          </Dialog>
        </>
      );
    }
    const { container } = render(<App />);
    const dialog = container.querySelector('dialog')!;
    const close = container.querySelector<HTMLButtonElement>('.nv-dialog__close')!;
    expect(dialog.open).toBe(true);
    expect(close.disabled).toBe(true);
    fireEvent.click(screen.getByText('done'));
    fireEvent.click(close);
    expect(dialog.open).toBe(false);
  });

  it('Item with onPress is a button, and disabled stops it', () => {
    const onPress = vi.fn<() => void>();
    render(
      <ItemList>
        <Item title="Stretch" onPress={onPress} />
        <Item title="Walk" onPress={onPress} disabled />
      </ItemList>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Stretch' }));
    fireEvent.click(screen.getByRole('button', { name: 'Walk' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('Avatar shows the first letter when the picture fails, and tries again with a new src', () => {
    const { container, rerender } = render(<Avatar src="/gone.png" name="noba" />);
    const img = container.querySelector('img');
    if (img) fireEvent.error(img);
    expect(screen.getByRole('img', { name: 'noba' }).textContent).toBe('N');
    rerender(<Avatar src="/new.png" name="noba" />);
    expect(container.querySelector('img')?.getAttribute('src')).toBe('/new.png');
  });

  it('TagInput without a label takes aria-label, reports the pending text and follows normalize', () => {
    const onPendingChange = vi.fn<(text: string) => void>();
    const onValueChange = vi.fn<(value: string[]) => void>();
    render(
      <TagInput
        aria-label="Tags"
        normalize={(tags) => tags.map((t) => t.toLowerCase())}
        onPendingChange={onPendingChange}
        onValueChange={onValueChange}
      />,
    );
    const input = screen.getByLabelText('Tags');
    fireEvent.input(input, { target: { value: 'React' } });
    expect(onPendingChange).toHaveBeenLastCalledWith('React');
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onValueChange).toHaveBeenLastCalledWith(['react']);
    expect(onPendingChange).toHaveBeenLastCalledWith('');
  });
});
