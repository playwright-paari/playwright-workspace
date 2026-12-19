import { test, expect } from '@playwright/test';

test('print table headers and all rows', async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto('https://practicetestautomation.com/practice-test-table/');

  const table = page.locator('#courses_table');

  // headers (th)
  const headers = await table.locator('thead th').allTextContents();
  console.log('HEADERS:', headers.join(' | '));

  // rows (td)
  const rows = table.locator('tbody tr');
  const rowCount = await rows.count();

  for (let i = 0; i < rowCount; i++) {
    const cells = await rows.nth(i).locator('td').allTextContents();
    console.log(`ROW ${i + 1}:`, cells.map((c) => c.trim()).join(' | '));
  }

  // validations
  expect(headers).toEqual(['ID', 'Course Name', 'Language', 'Level', 'Enrollments', 'Link']);
  expect(rowCount).toBe(9);
});

test('check if Course Name header is present', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-table/');

  const headers = await page.locator('#courses_table thead th').allTextContents();

  if (headers.includes('Course Name')) {
    console.log('Course Name header is there');
  } else {
    console.log('Course Name header is NOT there');
  }
});

test('check Course Name header using loop', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-table/');

  const headerCells = await page.locator('#courses_table thead th').all();
  let found = false;

  for (const header of headerCells) {
    const text = (await header.textContent())?.trim();
    if (text === 'Course Name') {
      found = true;
      break;
    }
  }

  if (found) {
    console.log('Course Name header is there');
  } else {
    console.log('Course Name header is NOT there');
  }
});