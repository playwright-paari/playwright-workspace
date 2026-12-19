import { test, expect } from '@playwright/test';

const PAGE_URL = 'https://www.w3schools.com/playwright/practice/actions.html';

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto(PAGE_URL);
});

test('1. getByRole: heading and button', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Actions', level: 1 })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Click me' })).toBeVisible();
});

test('2. getByText: visible text', async ({ page }) => {
  await expect(page.getByText('Not clicked yet')).toBeVisible();
  await expect(page.getByText('Hover over me')).toBeVisible();
});

test('3. getByLabel: the Notes field', async ({ page }) => {
  const notes = page.getByLabel('Notes');

  await notes.fill('Buy milk');
  await expect(notes).toHaveValue('Buy milk');
});

test('4. getByAltText: the image', async ({ page }) => {
  await expect(page.getByAltText('Green circle')).toBeVisible();
});

test('5. getByTitle: the title attribute', async ({ page }) => {
  await expect(page.getByTitle('Notes saved today')).toHaveText('0');
});

test('6. getByTestId: the click result', async ({ page }) => {
  await expect(page.getByTestId('click-result')).toHaveText('Not clicked yet');
});

test('7. click the button', async ({ page }) => {
  await page.getByRole('button', { name: 'Click me' }).click();

  await expect(page.getByTestId('click-result')).toHaveText('Clicked');
});

test('8. fill the note and save it', async ({ page }) => {
  const saveButton = page.getByRole('button', { name: 'Save note' });

  await expect(saveButton).toBeDisabled();

  await page.getByLabel('Notes').fill('Buy milk');
  await saveButton.click();

  await expect(page.getByTestId('note-status')).toHaveText('Note saved: Buy milk');
});