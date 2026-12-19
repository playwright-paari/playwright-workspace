import { test, expect } from '@playwright/test';

const PAGE_URL = 'https://the-internet.herokuapp.com/javascript_alerts';

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto(PAGE_URL);
});

test('1. JS Alert', async ({ page }) => {
  page.once('dialog', async (dialog) => {
    expect(dialog.message()).toBe('I am a JS Alert');
    await page.waitForTimeout(1000);
    await dialog.accept();
  });

  await page.getByRole('button', { name: 'Click for JS Alert' }).click();

  await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
});

test('2. JS Confirm - OK', async ({ page }) => {
  page.once('dialog', async (dialog) => {
    expect(dialog.message()).toBe('I am a JS Confirm');
    await page.waitForTimeout(1000);
    await dialog.accept();
  });

  await page.getByRole('button', { name: 'Click for JS Confirm' }).click();

  await expect(page.locator('#result')).toHaveText('You clicked: Ok');
});

test('3. JS Confirm - Cancel', async ({ page }) => {
  page.once('dialog', async (dialog) => {
    await page.waitForTimeout(1000);
    await dialog.dismiss();
  });

  await page.getByRole('button', { name: 'Click for JS Confirm' }).click();

  await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
});

test('4. JS Prompt', async ({ page }) => {
  page.once('dialog', async (dialog) => {
    expect(dialog.message()).toBe('I am a JS prompt');
    await page.waitForTimeout(1000);
    await dialog.accept('Hello Playwright');
  });

  await page.getByRole('button', { name: 'Click for JS Prompt' }).click();

  await expect(page.locator('#result')).toHaveText('You entered: Hello Playwright');
});