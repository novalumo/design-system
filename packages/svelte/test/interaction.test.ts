// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import { afterEach, describe, expect, it } from 'vitest';
import Interaction from './Interaction.svelte';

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

  it('Choice follows bind:group in both directions, for radios and checkboxes', async () => {
    render(Interaction);
    const box = (name: string) => screen.getByLabelText<HTMLInputElement>(name);
    expect(box('Alone').checked).toBe(true);
    expect(box('Mon').checked).toBe(true);
    await fireEvent.click(box('Office'));
    expect(screen.getByTestId('place').textContent).toBe('office');
    await fireEvent.click(screen.getByText('reset place'));
    expect(box('Home').checked).toBe(true);
    expect(box('Office').checked).toBe(false);
    await fireEvent.click(box('Tue'));
    await fireEvent.click(box('Mon'));
    expect(screen.getByTestId('days').textContent).toBe('tue');
  });

  it('Dialog closes with its close button, and stays open while busy', async () => {
    const { container } = render(Interaction);
    const dialog = container.querySelector('dialog')!;
    const close = container.querySelector<HTMLButtonElement>('.nv-dialog__close')!;
    expect(dialog.open).toBe(true);
    expect(close.disabled).toBe(true);
    await fireEvent.click(screen.getByText('done'));
    await fireEvent.click(close);
    expect(dialog.open).toBe(false);
  });

  it('Item with onPress is a button', async () => {
    render(Interaction);
    await fireEvent.click(screen.getByRole('button', { name: 'Stretch' }));
    expect(screen.getByTestId('pressed').textContent).toBe('1');
  });

  it('Avatar shows the first letter when the picture fails', async () => {
    const { container } = render(Interaction);
    const img = container.querySelector('.nv-avatar img');
    if (img) await fireEvent.error(img);
    expect(container.querySelector('.nv-avatar')!.textContent).toBe('N');
  });

  it('TagInput reports the pending text and follows normalize', async () => {
    render(Interaction);
    const input = screen.getByLabelText('Tags');
    await fireEvent.input(input, { target: { value: 'React' } });
    expect(screen.getByTestId('pending').textContent).toBe('React');
    await fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.getByTestId('tags').textContent).toBe('react');
  });
});
