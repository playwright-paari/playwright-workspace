import { test, expect } from '@playwright/test';

const HOME = 'https://the-internet.herokuapp.com/';

// 1) beforeAll: runs once. It has no "page" yet, so use it for messages or one-time setup.
test.beforeAll(async () => {
  console.log('beforeAll  : runs ONCE, before the first test');
});

// 2) beforeEach: runs before every test. Every test starts on the home page.
test.beforeEach(async ({ page }) => {
  console.log('  beforeEach : open the home page');
  await page.goto(HOME);
});

// 3) afterEach: runs after every test, even when the test fails.
//    testInfo tells you about the test that just finished.
test.afterEach(async ({}, testInfo) => {
  console.log(`  afterEach  : "${testInfo.title}" finished with status ${testInfo.status}`);
});

// 4) afterAll: runs once, after the last test.
test.afterAll(async () => {
  console.log('afterAll   : runs ONCE, after the last test');
});

// ---------------------------------------------------------------------------
// The tests. Notice: none of them needs its own page.goto(...) line.
// ---------------------------------------------------------------------------

test('1. the home page has the right heading', async ({ page }) => {
  console.log('    TEST 1');

  await expect(page.getByRole('heading', { name: 'Welcome to the-internet', level: 1 })).toBeVisible();
});

test('2. open the Checkboxes page from the home page', async ({ page }) => {
  console.log('    TEST 2');

  await page.getByRole('link', { name: 'Checkboxes' }).click();

  await expect(page).toHaveURL(/checkboxes/);
  await expect(page.getByRole('heading', { name: 'Checkboxes' })).toBeVisible();
});

test('3. every test starts fresh: test 2 left the home page, but we are back on it', async ({ page }) => {
  console.log('    TEST 3');

  await expect(page).toHaveURL(HOME); // beforeEach opened the home page again
});

test('4. filter the list of examples', async ({ page }) => {
  console.log('    TEST 4');

  await page.getByLabel('Filter examples').fill('checkbox');

  await expect(page.getByRole('link', { name: 'Checkboxes' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Drag and Drop' })).toBeHidden();
});
