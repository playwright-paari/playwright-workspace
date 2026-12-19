import { test, expect } from '@playwright/test';

const PAGE_URL = 'https://the-internet.herokuapp.com/toasts';

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto(PAGE_URL);
  await expect(page.locator('#duration')).toHaveValue('3000');
});

test('1. success toast appears and disappears', async ({ page }) => {
  await page.locator('#success-toast').click();

  const toast = page.locator('.toast-success');
  await expect(toast).toBeVisible();
  await expect(toast).toContainText('Saved successfully');
  await expect(page.locator('#toast-count')).toHaveText('Toasts shown: 1');
  await page.waitForTimeout(1000);

  // gone after about 3 seconds
  await expect(toast).toBeHidden({ timeout: 5000 });
});

test('2. error toast appears and disappears', async ({ page }) => {
  await page.locator('#error-toast').click();

  const toast = page.locator('.toast-error');
  await expect(toast).toBeVisible();
  await expect(toast).toContainText('Something went wrong');
  await expect(page.locator('#toast-count')).toHaveText('Toasts shown: 1');
  await page.waitForTimeout(1000);

  await expect(toast).toBeHidden({ timeout: 5000 });
});

test('3. info toast appears and can be closed with x', async ({ page }) => {
  await page.locator('#info-toast').click();

  const toast = page.locator('.toast-info');
  await expect(toast).toBeVisible();
  await expect(toast).toContainText('Here is some information');
  await expect(page.locator('#toast-count')).toHaveText('Toasts shown: 1');
  await page.waitForTimeout(1000);

  // close it before the 3 seconds are over
  await toast.getByRole('button', { name: 'Close' }).click();
  await expect(toast).toBeHidden();
});