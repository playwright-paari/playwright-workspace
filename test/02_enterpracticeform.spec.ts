import { test, expect } from '@playwright/test';

test('fill and submit the practice form', async ({ page }) => {
  
  await page.setViewportSize({ width: 1920, height: 1080 });

  await page.goto('https://demoqa.com/automation-practice-form');

  const firstName = 'Paari';
  const lastName = 'Kumar';
  const email = 'paari@example.com';
  const mobile = '9876543210';
  const address = '12 Main Street, Chennai';

  await page.locator('#firstName').fill(firstName);
  await page.locator('#lastName').fill(lastName);
  await page.locator('#userEmail').fill(email);
  await page.waitForTimeout(2000); 
  // the radio input is hidden, so click its label
  await page.getByText('Male', { exact: true }).click();
  await page.waitForTimeout(2000); 
  await page.locator('#userNumber').fill(mobile);
  await page.waitForTimeout(2000); 
  await page.locator('#subjectsInput').fill('Maths');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(2000); 
  await page.getByText('Sports', { exact: true }).click();
  await page.getByText('Music', { exact: true }).click();
  await page.waitForTimeout(2000); 
  await page.locator('#currentAddress').fill(address);
  await page.waitForTimeout(2000); 
  await page.locator('#state').click();
  await page.getByText('NCR', { exact: true }).click();
  await page.locator('#city').click();
  await page.getByText('Delhi', { exact: true }).click();
  await page.waitForTimeout(2000); 
  await page.locator('#submit').click();

  await expect(page.getByText('Thanks for submitting the form')).toBeVisible();

  await page.locator('#closeLargeModal').click();
});