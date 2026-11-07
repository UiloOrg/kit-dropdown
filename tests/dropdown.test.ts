import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { UDropdown } from '../src';

const items = [
  { key: 'a', label: 'A' },
  { key: 'b', label: 'B', disabled: true },
];

describe('UDropdown', () => {
  it('点击触发切换展开', async () => {
    const wrapper = mount(UDropdown, { props: { items }, slots: { default: '更多' } });
    await wrapper.find('.u-dropdown__trigger').trigger('click');
    expect(wrapper.emitted('update:open')?.[0]).toEqual([true]);
    wrapper.unmount();
  });

  it('展开时选择可用项', async () => {
    const wrapper = mount(UDropdown, { props: { items, open: true }, slots: { default: '更多' } });
    const buttons = document.body.querySelectorAll<HTMLButtonElement>('.u-dropdown__item');
    buttons[0]!.click();
    expect(wrapper.emitted('select')?.[0]).toEqual(['a']);
    wrapper.unmount();
  });
});
