import { test, expect } from '@playwright/test';

test('add employee inside the frame and verify the name', async ({ page }) => {
  const firstName = 'John';
  const middleName = 'Haviva';
  // letters only: the digits of the timestamp are turned into letters
  const suffix = Date.now().toString().slice(-6).replace(/\d/g, (d) => 'abcdefghij'[+d]);
  const lastName = 'Smith' + suffix;

  await page.setViewportSize({ width: 1920, height: 1080 });

  // login
  await page.goto('http://127.0.0.1/orangehrm-2.6/login.php');
  await page.locator('input[name="txtUserName"]').fill('admin');
  await page.locator('input[name="txtPassword"]').fill('admin');
  await page.getByRole('button', { name: 'Login' }).click();

  // menu: PIM > Add Employee
  await page.locator('#pim').hover();
  await page.getByRole('link', { name: 'Add Employee' }).click();
  await page.waitForTimeout(1000);

  const frame = page.frameLocator('iframe[name="rightMenu"]');

  await frame.locator('input[name="txtEmpFirstName"]').fill(firstName);
  await frame.locator('input[name="txtEmpLastName"]').fill(lastName);
  await frame.locator('input[name="txtEmpMiddleName"]').fill(middleName);
  await page.waitForTimeout(1000);

  await frame.locator('#btnEdit').click();
  await page.waitForTimeout(1000);

  // proof the save worked: Personal Details page with its Edit button
  await expect(frame.locator('#btnEditPers')).toBeVisible();

  // go to the list through the menu
  await page.locator('#pim').hover();
  await page.getByRole('link', { name: 'Employee List' }).click();
  await page.waitForTimeout(1000);

  // the new employee is a link in the table
  await expect(frame.locator('table.data-table a', { hasText: lastName })).toBeVisible();
});