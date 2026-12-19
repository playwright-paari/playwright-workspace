import { test, expect, Page } from '@playwright/test';

// Run: npx playwright test tests/24_dark-light-mode.spec.ts --headed --workers=1 --reporter=list

const URL = 'https://playwright.dev/';

async function isDark(page: Page) {
  return page.evaluate(() => window.matchMedia('(prefers-color-scheme: dark)').matches);
}

test('1 light mode', async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: 'light' });
  const page = await context.newPage();
  await page.goto(URL);

  expect(await isDark(page)).toBe(false);
  await page.screenshot({ path: 'screenshots/light.png' });
  await context.close();
});

test('2 dark mode', async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: 'dark' });
  const page = await context.newPage();
  await page.goto(URL);

  expect(await isDark(page)).toBe(true);
  await page.screenshot({ path: 'screenshots/dark.png' });
  await context.close();
});

test('3 light and dark side by side', async ({ browser }) => {
  const light = await browser.newContext({ colorScheme: 'light' });
  const dark = await browser.newContext({ colorScheme: 'dark' });
  const lightPage = await light.newPage();
  const darkPage = await dark.newPage();

  await lightPage.goto(URL);
  await darkPage.goto(URL);

  expect(await isDark(lightPage)).toBe(false);
  expect(await isDark(darkPage)).toBe(true);

  await light.close();
  await dark.close();
});

test('4 switch mode on the same page', async ({ page }) => {
  await page.goto(URL);

  await page.emulateMedia({ colorScheme: 'light' });
  expect(await isDark(page)).toBe(false);

  await page.emulateMedia({ colorScheme: 'dark' });
  expect(await isDark(page)).toBe(true);
});

test.describe('whole group in dark mode', () => {
  test.use({ colorScheme: 'dark' });

  test('5 page opens in dark mode', async ({ page }) => {
    await page.goto(URL);
    await expect(page).toHaveTitle(/Playwright/);
    expect(await isDark(page)).toBe(true);
  });
});