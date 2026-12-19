import { test, expect } from '@playwright/test';

const HOME = 'https://the-internet.herokuapp.com/';

// OUTSIDE hook: every test in this file, in every group, starts on the home page.
test.beforeEach(async ({ page }) => {
  console.log('  [file] beforeEach: open the home page');
  await page.goto(HOME);
});

// ===========================================================================
// GROUP A: tests on the Checkboxes page
// ===========================================================================
test.describe('Group A: Checkboxes page', () => {
  test.beforeAll(async () => {
    console.log('[A] beforeAll : once, before the first test of group A');
  });

  // Runs only for A1 and A2, AFTER the file's beforeEach (so we are already on the home page).
  test.beforeEach(async ({ page }) => {
    console.log('  [A] beforeEach: go to the Checkboxes page');
    await page.getByRole('link', { name: 'Checkboxes' }).click();
    await expect(page.getByRole('heading', { name: 'Checkboxes' })).toBeVisible();
  });

  test.afterEach(async ({}, testInfo) => {
    console.log(`  [A] afterEach : "${testInfo.title}" is ${testInfo.status}`);
  });

  test.afterAll(async () => {
    console.log('[A] afterAll  : once, after the last test of group A');
  });

  test('A1. the page has two checkboxes', async ({ page }) => {
    console.log('    TEST A1');

    await expect(page.getByRole('checkbox')).toHaveCount(2);
  });

  test('A2. check the first checkbox', async ({ page }) => {
    console.log('    TEST A2');

    const checkbox1 = page.getByRole('checkbox').nth(0);
    await checkbox1.check();

    await expect(checkbox1).toBeChecked();
  });
});

// ===========================================================================
// GROUP B: tests on the filter box of the home page
// ===========================================================================
test.describe('Group B: Filter box', () => {
  // Runs only for B1 and B2: type "drag" in the filter box.
  test.beforeEach(async ({ page }) => {
    console.log('  [B] beforeEach: type "drag" in the filter box');
    await page.getByLabel('Filter examples').fill('drag');
  });

  test('B1. only matching examples stay', async ({ page }) => {
    console.log('    TEST B1');

    await expect(page.getByRole('link', { name: 'Drag and Drop' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Checkboxes' })).toBeHidden();
  });

  test('B2. a word with no match shows a message', async ({ page }) => {
    console.log('    TEST B2');

    await page.getByLabel('Filter examples').fill('zzzzzz'); // replaces the "drag" from beforeEach

    await expect(page.getByText('No examples match.')).toBeVisible();
  });
});

// ===========================================================================
// A test in NO group: it only gets the file's beforeEach
// ===========================================================================
test('C. a test outside the groups: no group hooks run for it', async ({ page }) => {
  console.log('    TEST C');

  await expect(page).toHaveURL(HOME);
  await expect(page.getByLabel('Filter examples')).toHaveValue(''); // group B did not run, so the box is empty
});
