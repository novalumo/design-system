// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import { afterEach, describe, expect, it } from 'vitest';
import Interaction from './Interaction.svelte';

afterEach(cleanup);

describe('操作', () => {
  it('Switch は押すと bind:checked が切り替わる', async () => {
    render(Interaction);
    const sw = screen.getByRole('switch', { name: '通知' });
    await fireEvent.click(sw);
    expect(sw.getAttribute('aria-checked')).toBe('true');
    expect(screen.getByTestId('checked').textContent).toBe('true');
  });

  it('Tabs は矢印キーと End で選び直し、bind:value に入る', async () => {
    render(Interaction);
    const [d, m, y] = screen.getAllByRole('tab');
    await fireEvent.keyDown(d!, { key: 'ArrowRight' });
    expect(m!.getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(m);
    await fireEvent.keyDown(m!, { key: 'End' });
    expect(y!.getAttribute('aria-selected')).toBe('true');
    expect(screen.getByTestId('value').textContent).toBe('y');
  });
});
