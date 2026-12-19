import { test, expect } from '@playwright/test';

const PAGE_URL = 'https://demoqa.com/sortable';

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto(PAGE_URL);
});

test('1. List: sort Six to One', async ({ page }) => {
  const pane = page.locator('#demo-tabpane-list');
  const items = pane.locator('.list-group-item');
  const order = ['Six', 'Five', 'Four', 'Three', 'Two', 'One'];

  await page.waitForTimeout(1000);

  for (let i = 0; i < order.length; i++) {
    await pane.getByText(order[i], { exact: true }).dragTo(items.nth(i), {
      targetPosition: { x: 10, y: 2 },
    });
    await page.waitForTimeout(500);
  }

  await expect(items).toHaveText(order);
});

test('2. Grid: sort Nine to One', async ({ page }) => {
  await page.locator('#demo-tab-grid').click();
  await page.waitForTimeout(1000);

  const pane = page.locator('#demo-tabpane-grid');
  const items = pane.locator('.list-group-item');
  const order = ['Nine', 'Eight', 'Seven', 'Six', 'Five', 'Four', 'Three', 'Two', 'One'];

  for (let i = 0; i < order.length; i++) {
    await pane.getByText(order[i], { exact: true }).dragTo(items.nth(i), {
      targetPosition: { x: 10, y: 2 },
    });
    await page.waitForTimeout(500);
  }

  await expect(items).toHaveText(order);
});