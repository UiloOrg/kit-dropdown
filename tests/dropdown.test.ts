import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';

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

  it('展开后支持键盘导航并跳过禁用项', async () => {
    const wrapper = mount(UDropdown, {
      props: {
        items: [
          { key: 'a', label: 'A' },
          { key: 'b', label: 'B', disabled: true },
          { key: 'c', label: 'C' },
        ],
        open: true,
      },
      slots: { default: '更多' },
      attachTo: document.body,
    });
    await nextTick();
    const panel = document.body.querySelector('.u-dropdown') as HTMLElement;
    panel.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    expect(document.activeElement?.textContent?.trim()).toBe('A');
    panel.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    expect(document.activeElement?.textContent?.trim()).toBe('C');
    panel.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    expect(document.activeElement?.textContent?.trim()).toBe('A');
    panel.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    expect(document.activeElement?.textContent?.trim()).toBe('C');
    panel.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }));
    expect(document.activeElement?.textContent?.trim()).toBe('A');
    panel.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(wrapper.emitted('update:open')).toEqual([[false]]);
    wrapper.unmount();
  });

  it('面板无焦点项时 ArrowUp 聚焦最后一项', async () => {
    const wrapper = mount(UDropdown, {
      props: {
        items: [
          { key: 'a', label: 'A' },
          { key: 'c', label: 'C' },
        ],
        open: true,
      },
      slots: { default: '更多' },
      attachTo: document.body,
    });
    await nextTick();
    (document.activeElement as HTMLElement | null)?.blur();
    const panel = document.body.querySelector('.u-dropdown') as HTMLElement;
    panel.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }));
    expect(document.activeElement?.textContent?.trim()).toBe('C');
    wrapper.unmount();
  });

  it('listbox 模式使用 option 语义并标记选中项', async () => {
    const wrapper = mount(UDropdown, {
      props: {
        contentRole: 'listbox',
        open: true,
        items: [
          { key: 'a', label: 'A', selected: true },
          { key: 'b', label: 'B' },
        ],
      },
      slots: { default: '更多' },
      attachTo: document.body,
    });
    await nextTick();
    const panel = document.body.querySelector('.u-dropdown') as HTMLElement;
    expect(panel.getAttribute('role')).toBe('listbox');
    const options = panel.querySelectorAll<HTMLElement>('[role="option"]');
    expect(options).toHaveLength(2);
    expect(options[0]?.getAttribute('aria-selected')).toBe('true');
    expect(options[1]?.getAttribute('aria-selected')).toBe('false');
    wrapper.unmount();
  });

  it('closeOnSelect=false 时选择后保持展开', async () => {
    const wrapper = mount(UDropdown, {
      props: { items, open: true, closeOnSelect: false },
      slots: { default: '更多' },
      attachTo: document.body,
    });
    await nextTick();
    document.body.querySelector<HTMLButtonElement>('.u-dropdown__item')?.click();
    expect(wrapper.emitted('select')?.[0]).toEqual(['a']);
    expect(wrapper.emitted('update:open')).toBeUndefined();
    wrapper.unmount();
  });

  it('触发元素按下方向键请求展开', async () => {
    const wrapper = mount(UDropdown, { props: { items }, slots: { default: '更多' } });
    await wrapper.find('.u-dropdown__trigger').trigger('keydown', { key: 'ArrowDown' });
    expect(wrapper.emitted('update:open')?.[0]).toEqual([true]);
    wrapper.unmount();
  });

  it('受控打开时刷新定位并聚焦首个可用项，关闭后清理面板尺寸', async () => {
    const wrapper = mount(UDropdown, {
      props: { items, open: false },
      slots: { default: '更多' },
      attachTo: document.body,
    });
    await wrapper.setProps({ open: true });
    await vi.waitFor(() => expect(document.activeElement?.textContent?.trim()).toBe('A'), {
      timeout: 3000,
    });
    await wrapper.setProps({ open: false });
    await nextTick();
    expect(document.body.querySelector('.u-dropdown')).toBeNull();
    wrapper.unmount();
  });
});

describe('inline 预览', () => {
  it('同时渲染触发元素与浮层内容', () => {
    const wrapper = mount(UDropdown, { props: { inline: true, items } });
    expect(wrapper.find('.u-dropdown.is-inline').exists()).toBe(true);
    expect(wrapper.find('.u-dropdown__trigger.is-inline').exists()).toBe(true);
    wrapper.unmount();
  });
});

it('dock=bottom 时面板停靠视口底部', async () => {
  const wrapper = mount(UDropdown, {
    props: { items, open: true, dock: 'bottom' },
    slots: { default: '更多' },
    attachTo: document.body,
  });
  await nextTick();
  const panel = document.body.querySelector('.u-dropdown') as HTMLElement;
  expect(panel.classList.contains('is-docked')).toBe(true);
  expect(panel.style.position).toBe('fixed');
  expect(panel.style.bottom).toBe('0px');
  expect(panel.style.width).toBe('100%');
  wrapper.unmount();
});
