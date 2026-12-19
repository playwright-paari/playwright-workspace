import { test, expect } from '@playwright/test';

// test.slow() = give this test 3x the normal timeout.
// Run: npx playwright test tests/20_test-slow.spec.ts --workers=1 --reporter=list

const HOME = 'https://the-internet.herokuapp.com/';

test.beforeEach(async ({ page }) => {
  await page.goto(HOME);
});

test('1 normal test', async ({ page }, testInfo) => {
  console.log('timeout:', testInfo.timeout);
  await expect(page).toHaveTitle('The Internet');
});

test('2 slow test - 3x timeout', async ({ page }, testInfo) => {
  test.slow();
  console.log('timeout:', testInfo.timeout);
  expect(testInfo.timeout).toBe(testInfo.project.timeout * 3);
  await expect(page).toHaveTitle('The Internet');
});

test('3 slow only on firefox', async ({ page, browserName }, testInfo) => {
  test.slow(browserName === 'firefox', 'Firefox is slow here');
  console.log('timeout:', testInfo.timeout);
  await expect(page).toHaveTitle('The Internet');
});

test('4 custom timeout - 60 seconds', async ({ page }, testInfo) => {
  test.setTimeout(60000);
  console.log('timeout:', testInfo.timeout);
  expect(testInfo.timeout).toBe(60000);
  await expect(page).toHaveTitle('The Internet');
});