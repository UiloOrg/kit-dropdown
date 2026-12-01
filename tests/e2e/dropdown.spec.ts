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
