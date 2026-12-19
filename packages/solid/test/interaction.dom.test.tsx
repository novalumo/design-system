import { render } from '@solidjs/web';
import { flush } from 'solid-js';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Switch, Tabs } from '../src/index.ts';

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
});
