import { test, expect } from '@playwright/test';

const PAGE_URL = 'https://demoqa.com/browser-windows';

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto(PAGE_URL);
});

test('1. page heading and buttons are visible', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Browser Windows' })).toBeVisible();
  await expect(page.locator('#tabButton')).toBeVisible();
  await expect(page.locator('#windowButton')).toBeVisible();
  await expect(page.locator('#messageWindowButton')).toBeVisible();
});

test('2. New Tab opens a new page', async ({ page, context }) => {
  const pagePromise = context.waitForEvent('page');
  await page.locator('#tabButton').click();
  const newTab = await pagePromise;

  await newTab.waitForLoadState();
  await page.waitForTimeout(1000);

  await expect(newTab).toHaveURL(/sample/);
  await expect(newTab.locator('#sampleHeading')).toHaveText('This is a sample page');

  await newTab.close();
  await page.waitForTimeout(1000);

  await expect(page.getByRole('heading', { name: 'Browser Windows' })).toBeVisible();
});

test('3. New Window opens a new page', async ({ page, context }) => {
  const pagePromise = context.waitForEvent('page');
  await page.locator('#windowButton').click();
  const newWindow = await pagePromise;

  await newWindow.waitForLoadState();
  await page.waitForTimeout(1000);

  await expect(newWindow.locator('#sampleHeading')).toHaveText('This is a sample page');

  await newWindow.close();
});