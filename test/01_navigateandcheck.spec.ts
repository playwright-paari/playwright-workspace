import { test, expect } from '@playwright/test';

const PAGE_URL = 'https://demoqa.com/';

const cards = [
  { name: 'Elements', href: '/elements' },
  { name: 'Forms', href: '/forms' },
  { name: 'Alerts, Frame & Windows', href: '/alertsWindows' },
  { name: 'Widgets', href: '/widgets' },
  { name: 'Interactions', href: '/interaction' },
  { name: 'Book Store Application', href: '/books' },
];

test.beforeEach(async ({ page }) => {
  await page.goto(PAGE_URL);
});

test.describe('DemoQA home page', () => {
  test('1. page title', async ({ page }) => {
    await expect(page).toHaveTitle('demosite');
  });

  test('2. header logo links to demoqa.com', async ({ page }) => {
    await expect(page.locator('header img')).toBeVisible();
    await expect(page.locator('header a')).toHaveAttribute('href', 'https://demoqa.com');
  });

  test('3. getByAltText: banner image', async ({ page }) => {
    await expect(page.getByAltText('Selenium Online Training')).toBeVisible();
  });

  test('4. getByRole heading: there are 6 card headings', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 5 })).toHaveCount(6);

    for (const card of cards) {
      await expect(page.getByRole('heading', { name: card.name })).toBeVisible();
    }
  });

  test('5. getByRole link: every card links to the right page', async ({ page }) => {
    for (const card of cards) {
      await expect(page.getByRole('link', { name: card.name })).toHaveAttribute('href', card.href);
    }
  });

  test('6. getByText: card names are visible', async ({ page }) => {
    for (const card of cards) {
      await expect(page.getByText(card.name, { exact: true })).toBeVisible();
    }
  });

  test('7. footer', async ({ page }) => {
    await expect(page.locator('footer')).toContainText('ALL RIGHTS RESERVED');
  });

  test('8. getByTitle: no title attributes on this page', async ({ page }) => {
    await expect(page.getByTitle(/.+/)).toHaveCount(0);
  });
});