import { test, expect } from '@playwright/test';

test('home page loads', { tag: '@smoke' }, async ({ page }) => {
  await page.goto('https://playwright.dev');
  await expect(page).toHaveTitle(/Playwright/);
});