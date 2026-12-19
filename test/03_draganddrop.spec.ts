import { test, expect } from '@playwright/test';

test('handle drag and drop',async ({ page }) => {
  await page.goto('https://demoqa.com/droppable/');

  const pane = page.locator('//div[@id="droppableExample-tabpane-simple"]');
  await page.waitForTimeout(1000)
  const source = pane.locator('//div[@id="draggable"]');
  const target = pane.locator('//div[@id="droppable"]');

  await page.waitForTimeout(2000); 
  await source.dragTo(target);
  await page.waitForTimeout(2000); // Wait for the drop action to complete
  
  await expect(target).toHaveText('Dropped!');

});

test('drag circle and square onto rectangles', async ({ page }) => {
  await page.goto('https://demos.jointjs.com/port-drag-drop/');

  const circle     = page.locator('//*[@id="v-22"]');
  const square     = page.locator('//*[@id="v-18"]');
  const rectangle1 = page.locator('//*[@id="v-24"]');
  const rectangle2 = page.locator('//*[@id="v-34"]');

  await circle.dragTo(rectangle1);
  await page.waitForTimeout(2000); 
  await square.dragTo(rectangle2);
  await page.waitForTimeout(2000); 
});