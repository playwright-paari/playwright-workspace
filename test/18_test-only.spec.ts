import { test, expect } from '@playwright/test';

// test.only = run ONLY this test, skip all others (in ALL files of the run).
// Use it while writing a test. NEVER commit it.
// Run: npx playwright test tests/18_test-only.spec.ts

const HOME = 'https://the-internet.herokuapp.com/';

test.beforeEach(async ({ page }) => {
  await page.goto(HOME);
});

test('test 1 - heading is visible', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Welcome to the-internet', level: 1 })).toBeVisible();
});

test.only('test 2 - ONLY this test runs', async ({ page }) => {
  await expect(page).toHaveTitle('The Internet');
});

test('test 3 - Checkboxes link is visible', async ({ page }) => {
  await expect(page.getByRole('link', { name: 'Checkboxes' })).toBeVisible();
});