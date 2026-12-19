import { test, expect } from '@playwright/test';

const PAGE_URL = 'https://the-internet.herokuapp.com/autocomplete';

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto(PAGE_URL);
});

test('1. type P and select the first suggestion', async ({ page }) => {
  const input = page.locator('#autocomplete');
  const options = page.getByRole('option');

  // type like a real user so the suggestions are triggered
  await input.pressSequentially('p');

  // wait for the server answer (suggestions appear after a delay)
  await expect(options.first()).toBeVisible();
  console.log('First suggestion:', await options.first().textContent());
  await page.waitForTimeout(1000);

  // select the first suggestion with the keyboard
  await input.press('ArrowDown');
  await input.press('Enter');

  await expect(page.locator('#selected')).toHaveText(/You selected: /);
  console.log('Result:', await page.locator('#selected').textContent());
  await page.waitForTimeout(1000);
});

test('2. type Q and there are no suggestions', async ({ page }) => {
  const input = page.locator('#autocomplete');

  await input.pressSequentially('q');

  // the status text shows the result after the server answers
  await expect(page.locator('#status')).toHaveText('No suggestions');
  await expect(page.getByRole('option')).toHaveCount(0);
  await expect(page.locator('#selected')).toHaveText('Nothing selected');
  await page.waitForTimeout(1000);
});