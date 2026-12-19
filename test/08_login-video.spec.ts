import { test, expect } from '@playwright/test';

const PAGE_URL = 'https://the-internet.herokuapp.com/login';

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto(PAGE_URL);
});

test('1. login with valid user', async ({ page }) => {
  const username = 'tomsmith';
  const password = 'SuperSecretPassword!';

  await page.locator('#username').fill(username);
  await page.locator('#password').fill(password);
  await page.waitForTimeout(1000);

  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForTimeout(1000);

  await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
  await expect(page.getByRole('heading', { name: 'Secure Area' })).toBeVisible();
});

test('2. login with wrong password', async ({ page }) => {
  await page.locator('#username').fill('tomsmith');
  await page.locator('#password').fill('wrongpassword');
  await page.waitForTimeout(1000);

  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForTimeout(1000);

  await expect(page.locator('#flash')).toContainText('Your password is invalid!');
});