// @vitest-environment jsdom
import { mount } from '@vue/test-utils';
import { defineComponent, h, ref } from 'vue';
import { describe, expect, it } from 'vitest';
import { Switch, Tabs } from '../src/index.ts';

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
});
