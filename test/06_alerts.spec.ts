import { test, expect } from '@playwright/test';

const PAGE_URL = 'https://demoqa.com/alerts';

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto(PAGE_URL);
});

test('1. simple alert appears right away', async ({ page }) => {
  let message = '';

  page.once('dialog', async (dialog) => {
    message = dialog.message();
    await page.waitForTimeout(2000); // alert stays open so you can see it
    await dialog.accept();
  });

  await page.locator('#alertButton').click();
  await page.waitForTimeout(1000);

  expect(message).toBe('You clicked a button');
});

test('2. timer alert appears after 5 seconds', async ({ page }) => {
  let message = '';

  page.once('dialog', async (dialog) => {
    message = dialog.message();
    await page.waitForTimeout(2000); // alert stays open so you can see it
    await dialog.accept();
  });

  await page.locator('#timerAlertButton').click();

  await expect.poll(() => message, { timeout: 10000 }).not.toBe('');
  await page.waitForTimeout(3000); // let the alert finish closing

  expect(message).toBe('This alert appeared after 5 seconds');
});