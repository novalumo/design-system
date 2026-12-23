// @vitest-environment jsdom
import { mount } from '@vue/test-utils';
import { defineComponent, h, ref } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { Avatar, Dialog, Item, Switch, Tabs, TagInput, Tree } from '../src/index.ts';
import { treeItems } from '../../../test/parity/cases.ts';

// jsdom has no showModal or close
HTMLDialogElement.prototype.showModal = function () {
  this.setAttribute('open', '');
};
HTMLDialogElement.prototype.close = function () {
  this.removeAttribute('open');
  this.dispatchEvent(new Event('close'));
};

describe('操作', () => {
  it('Switch は押すと v-model が切り替わる', async () => {
    const w = mount(Switch, {
      props: { modelValue: false, 'onUpdate:modelValue': (v: boolean) => w.setProps({ modelValue: v }) },
      attrs: { 'aria-label': '通知' },
    });
    await w.trigger('click');
    expect(w.attributes('aria-checked')).toBe('true');
    expect(w.emitted('update:modelValue')?.[0]).toEqual([true]);
  });

  it('Tabs は矢印キーと End で選び直す', async () => {
    const value = ref('d');
    const items = [
      { value: 'd', label: '日' },
      { value: 'm', label: '月' },
      { value: 'y', label: '年' },
    ];
    const w = mount(
      defineComponent(
        () => () =>
          h(Tabs, { label: '期間', items, modelValue: value.value, 'onUpdate:modelValue': (v?: string) => (value.value = v ?? '') }),
      ),
      { attachTo: document.body },
    );
    const tabs = () => w.findAll('[role="tab"]');
    await tabs()[0]!.trigger('keydown', { key: 'ArrowRight' });
    expect(tabs()[1]!.attributes('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(tabs()[1]!.element);
    await tabs()[1]!.trigger('keydown', { key: 'End' });
    expect(tabs()[2]!.attributes('aria-selected')).toBe('true');
    expect(tabs()[0]!.attributes('tabindex')).toBe('-1');
    expect(value.value).toBe('y');
    w.unmount();
  });

  it('Tree は選ぶと v-model が変わり、開いた段を閉じない', async () => {
    const value = ref('src/tree.ts');
    const w = mount(
      defineComponent(
        () => () =>
          h(Tree, {
            label: 'ファイル',
            items: treeItems,
            modelValue: value.value,
            'onUpdate:modelValue': (v?: string) => (value.value = v ?? ''),
          }),
      ),
      { attachTo: document.body },
    );
    const item = (label: string) => w.findAll('[role="treeitem"]').find((x) => x.find('.nv-tree__label').text() === label)!;
    await item('docs').find('.nv-tree__label').trigger('click');
    await item('index.ts').find('.nv-tree__label').trigger('click');
    expect(value.value).toBe('src/index.ts');
    expect(item('index.ts').attributes('aria-selected')).toBe('true');
    expect(item('tree.ts').attributes('aria-selected')).toBe('false');
    expect(item('docs').attributes('aria-expanded')).toBe('true');
    w.unmount();
  });

  it('Dialog closes with its close button, and stays open while busy', async () => {
    const w = mount(Dialog, {
      props: { title: 'Log', closable: true, busy: true, open: true, 'onUpdate:open': (v: boolean) => w.setProps({ open: v }) },
      attachTo: document.body,
    });
    const dialog = w.element as HTMLDialogElement;
    expect(dialog.open).toBe(true);
    expect(w.find('.nv-dialog__close').attributes('disabled')).toBe('');
    await w.setProps({ busy: false });
    await w.find('.nv-dialog__close').trigger('click');
    expect(dialog.open).toBe(false);
    expect(w.emitted('update:open')?.at(-1)).toEqual([false]);
    w.unmount();
  });

  it('Item with @press is a button', async () => {
    const press = vi.fn<() => void>();
    const w = mount(
      defineComponent({ components: { Item }, setup: () => ({ press }), template: '<Item title="Stretch" @press="press" />' }),
    );
    await w.find('button.nv-item__link').trigger('click');
    expect(press).toHaveBeenCalledTimes(1);
  });

  it('Avatar shows the first letter when the picture fails', async () => {
    const w = mount(Avatar, { props: { src: '/gone.png', name: 'noba' } });
    if (w.find('img').exists()) await w.find('img').trigger('error');
    expect(w.text()).toBe('N');
    expect(w.attributes('aria-label')).toBe('noba');
  });

  it('TagInput emits the pending text and follows normalize', async () => {
    const w = mount(TagInput, {
      props: { normalize: (tags: readonly string[]) => tags.map((t) => t.toLowerCase()) },
      attrs: { 'aria-label': 'Tags' },
    });
    await w.find('input').setValue('React');
    expect(w.emitted('pending')).toEqual([['React']]);
    await w.find('input').trigger('keydown', { key: 'Enter' });
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([['react']]);
  });
});
