// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useState } from 'react';
import { Switch, TagInput, Tabs, Tree } from '../src/index.ts';
import { treeItems } from '../../../test/parity/cases.ts';

afterEach(cleanup);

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
});
