// @vitest-environment jsdom
import { mount } from '@vue/test-utils';
import { defineComponent, h, ref } from 'vue';
import { describe, expect, it } from 'vitest';
import { Switch, Tabs, Tree } from '../src/index.ts';
import { treeItems } from '../../../test/parity/cases.ts';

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
});
