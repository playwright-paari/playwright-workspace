import { test, expect } from '@playwright/test';
import * as fs from 'fs';

// Screenshots are saved in the "screenshots" folder.
// Run: npx playwright test tests/21_screenshots.spec.ts --workers=1 --reporter=list

const HOME = 'https://the-internet.herokuapp.com/';
const DIR = 'screenshots';

function stamp() {
  return new Date().toISOString().replace(/[:.]/g, '-');
}

function safe(title: string) {
  return title.replace(/\W+/g, '_');
}

test.beforeEach(async ({ page }) => {
  await page.goto(HOME);
});

test.describe('Always take screenshot', () => {
  test('whole page with timestamp', async ({ page }) => {
    const file = `${DIR}/whole-page_${stamp()}.png`;
    await page.screenshot({ path: file, fullPage: true });
    expect(fs.existsSync(file)).toBe(true);
  });

  test('one object only', async ({ page }) => {
    const file = `${DIR}/heading.png`;
    await page.getByRole('heading', { name: 'Welcome to the-internet', level: 1 }).screenshot({ path: file });
    expect(fs.existsSync(file)).toBe(true);
  });
});

test.describe('Only PASSED tests', () => {
  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status === 'passed') {
      await page.screenshot({ path: `${DIR}/passed_${safe(testInfo.title)}_${stamp()}.png` });
    }
  });

  test('passed 1 - title', async ({ page }) => {
    await expect(page).toHaveTitle('The Internet');
  });

  test('passed 2 - link', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'Checkboxes' })).toBeVisible();
  });
});

test.describe('Only FAILED tests', () => {
  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status === 'failed') {
      await page.screenshot({ path: `${DIR}/failed_${safe(testInfo.title)}_${stamp()}.png`, fullPage: true });
    }
  });

  test('this one passes - no screenshot', async ({ page }) => {
    await expect(page).toHaveTitle('The Internet');
  });

  test('FAILS ON PURPOSE - screenshot taken', async ({ page }) => {
    await expect(page).toHaveTitle('Wrong Title', { timeout: 2000 });
  });
});