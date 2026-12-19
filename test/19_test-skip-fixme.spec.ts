import { test, expect } from '@playwright/test';

// Run: npx playwright test tests/19_test-skip-fixme.spec.ts --workers=1 --reporter=list

const HOME = 'https://the-internet.herokuapp.com/';
const ENV = 'prod'; // change to 'qa' and the conditional test will run

test.beforeEach(async ({ page }) => {
  await page.goto(HOME);
});

test('1 normal test', async ({ page }) => {
  await expect(page).toHaveTitle('The Internet');
});

// Fully skipped: never runs
test.skip('2 skipped - not needed now', async ({ page }) => {
  await expect(page).toHaveTitle('Wrong Title');
});

// Conditional skip: skipped only when the condition is true
test('3 skipped only on prod', async ({ page }) => {
  test.skip(ENV === 'prod', 'Not for prod');
  await expect(page.getByRole('link', { name: 'Checkboxes' })).toBeVisible();
});

test('4 skipped only on firefox', async ({ page, browserName }) => {
  test.skip(browserName === 'firefox', 'Known issue in firefox');
  await expect(page.getByRole('link', { name: 'Checkboxes' })).toBeVisible();
});

// fixme: test is broken, will fix later. Not run
test.fixme('5 fixme - broken, fix later', async ({ page }) => {
  await expect(page).toHaveTitle('Wrong Title');
});

// fail: we EXPECT it to fail. Passes if it fails, reports error if it passes
test('6 known bug - expected to fail', async ({ page }) => {
  test.fail();
  await expect(page).toHaveTitle('Wrong Title');
});

// Skip a whole group
test.describe.skip('7 skipped group', () => {
  test('7a inside skipped group', async ({ page }) => {
    await expect(page).toHaveTitle('Wrong Title');
  });
  test('7b inside skipped group', async ({ page }) => {
    await expect(page).toHaveTitle('Wrong Title');
  });
});