import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('dropdown：键盘导航与关闭回焦', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');

  const trigger = page.getByRole('button', { name: '更多', exact: true });
  await expect(trigger).toBeVisible();
  await captureStep(page, testInfo, '01-entry');

  await trigger.click();
  const menu = page.getByRole('menu', { name: '更多操作' });
  await expect(menu).toBeVisible();
  const items = menu.getByRole('menuitem');
  await expect(items).toHaveCount(2);
  await expect(items.first()).toBeFocused();
  await captureStep(page, testInfo, '02-open');

  await page.keyboard.press('ArrowDown');
  await expect(items.nth(1)).toBeFocused();
  await page.keyboard.press('Home');
  await expect(items.first()).toBeFocused();
  await page.keyboard.press('End');
  await expect(items.nth(1)).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();

  await page.keyboard.press('ArrowDown');
  await expect(menu).toBeVisible();
  await expect(items.first()).toBeFocused();
  await captureStep(page, testInfo, '03-keyboard-open');

  expect(errors).toEqual([]);
});

test('dropdown：选择、禁用项、dock 面板与面板键盘回退', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const trigger = page.locator('#dropdown-coverage-trigger');
  await trigger.click();
  const menu = page.getByRole('menu', { name: '覆盖菜单' });
  await expect(menu).toBeVisible();
  const items = menu.getByRole('menuitem');
  await expect(items).toHaveCount(3);

  await items.nth(0).click();
  await expect(page.locator('#dropdown-selected')).toHaveText('rename');
  await expect(menu).toHaveCount(0);

  await trigger.click();
  await expect(menu).toBeVisible();
  await expect(items.nth(0)).toBeFocused();
  await items.nth(1).evaluate((element) => {
    element.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  });
  await expect(menu).toBeVisible();
  await expect(page.locator('#dropdown-selected')).toHaveText('rename');

  await trigger.focus();
  await menu.evaluate((element) => {
    element.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
  });
  await expect(items.nth(0)).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(items.nth(2)).toBeFocused();
  await captureStep(page, testInfo, '04-select-keyboard', {
    selector: '[role="menu"][aria-label="覆盖菜单"]',
  });
  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0);

  const dockTrigger = page.locator('#dropdown-dock-trigger');
  await dockTrigger.click();
  const dockMenu = page.getByRole('menu', { name: '底部菜单' });
  await expect(dockMenu).toBeVisible();
  await expect(dockMenu).toHaveClass(/is-docked/);
  const dockStyle = await dockMenu.evaluate((element) => {
    const style = getComputedStyle(element);
    return { position: style.position, bottom: style.bottom };
  });
  expect(dockStyle.position).toBe('fixed');
  expect(dockStyle.bottom).toBe('0px');
  await captureStep(page, testInfo, '05-dock', {
    selector: '[role="menu"][aria-label="底部菜单"]',
  });

  expect(errors).toEqual([]);
});
