import { test, expect } from '@playwright/test';

const PAGE_URL = 'https://the-internet.herokuapp.com/windows';

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto(PAGE_URL);
});

test('open a new window and verify it', async ({ page, context }) => {
  await expect(page.getByRole('heading', { name: 'Opening a new window' })).toBeVisible();

  // start listening BEFORE the click
  const newPagePromise = context.waitForEvent('page');
  await page.getByRole('link', { name: 'Click Here' }).click();
  const newWindow = await newPagePromise;

  await newWindow.waitForLoadState();
  await page.waitForTimeout(1000);

  // verify the new window
  await expect(newWindow).toHaveURL('https://the-internet.herokuapp.com/windows/new');
  await expect(newWindow).toHaveTitle('New Window');
  await expect(newWindow.getByRole('heading', { name: 'New Window' })).toBeVisible();

  // close the new window and come back to the original
  await newWindow.close();
  await page.waitForTimeout(1000);

  await expect(page).toHaveURL(PAGE_URL);
  await expect(page.getByRole('heading', { name: 'Opening a new window' })).toBeVisible();
});