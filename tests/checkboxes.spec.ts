import { test, expect } from '@playwright/test';

/**
 * CHECKBOXES: check and uncheck
 * Page: https://the-internet.herokuapp.com/checkboxes
 *
 * What the page looks like when it opens:
 *
 *      [ ] checkbox 1        <- NOT checked
 *      [x] checkbox 2        <- checked
 *
 * Three things to learn:
 *
 *   locator.check()          make sure it is CHECKED     (does nothing if it already is)
 *   locator.uncheck()        make sure it is UNCHECKED   (does nothing if it already is)
 *   expect(locator).toBeChecked()      assert: it is checked
 *   expect(locator).not.toBeChecked()  assert: it is NOT checked
 *
 * Run:  npx playwright test tests/checkboxes.spec.ts --headed --workers=1
 * UI:   npx playwright test tests/checkboxes.spec.ts --ui
 */

test.describe('Checkboxes page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/checkboxes');
  });

  test('1. the page has two checkboxes', async ({ page }) => {
    const checkboxes = page.getByRole('checkbox');

    await expect(checkboxes).toHaveCount(2);
  });

  test('2. starting state: box 1 is empty, box 2 is checked', async ({ page }) => {
    const checkbox1 = page.getByRole('checkbox').nth(0); // nth starts at 0, so 0 = the first one
    const checkbox2 = page.getByRole('checkbox').nth(1); // 1 = the second one

    await expect(checkbox1).not.toBeChecked();
    await expect(checkbox2).toBeChecked();
  });

  test('3. check checkbox 1', async ({ page }) => {
    const checkbox1 = page.getByRole('checkbox').nth(0);

    await checkbox1.check();

    await expect(checkbox1).toBeChecked();
  });

  test('4. uncheck checkbox 2', async ({ page }) => {
    const checkbox2 = page.getByRole('checkbox').nth(1);

    await checkbox2.uncheck();

    await expect(checkbox2).not.toBeChecked();
  });

  test('5. MAIN TASK: uncheck the checked box and check the other one', async ({ page }) => {
    const checkbox1 = page.getByRole('checkbox').nth(0);
    const checkbox2 = page.getByRole('checkbox').nth(1);

    // Before
    await expect(checkbox1).not.toBeChecked();
    await expect(checkbox2).toBeChecked();

    // Do the swap
    await checkbox2.uncheck(); // the checked one -> unchecked
    await checkbox1.check(); // the other one -> checked

    // After: it is the opposite of the start
    await expect(checkbox1).toBeChecked();
    await expect(checkbox2).not.toBeChecked();
  });

  test('6. check() is safe to repeat, click() toggles', async ({ page }) => {
    const checkbox2 = page.getByRole('checkbox').nth(1); // starts checked

    await checkbox2.check(); // already checked, so nothing happens
    await expect(checkbox2).toBeChecked();

    await checkbox2.click(); // click flips it every time
    await expect(checkbox2).not.toBeChecked();

    await checkbox2.click();
    await expect(checkbox2).toBeChecked();
  });

  test('7. check both boxes with a loop', async ({ page }) => {
    const allBoxes = await page.getByRole('checkbox').all(); // a list of the two checkboxes

    for (const box of allBoxes) {
      await box.check();
    }

    for (const box of allBoxes) {
      await expect(box).toBeChecked();
    }
  });

  /**
   * XPATH: a way to find an element by its PATH in the page's HTML.
   * Use it when getByRole / getByText cannot do the job. It is the last choice, like CSS.
   *
   *   HTML of the page:                          XPath meaning:
   *   <form id="checkboxes">                     //form[@id="checkboxes"]
   *     <input type="checkbox">                       //input[@type="checkbox"]
   *     <input type="checkbox" checked>               //input[@checked]
   *   </form>
   *
   *   //     = look anywhere in the page          /      = direct child
   *   [@id="x"] = the attribute id equals x       [1]    = the first one
   *
   * IMPORTANT: XPath counts from 1  ( [1] = first ).  Playwright's nth() counts from 0.
   */
  test('8. XPath: find the checkboxes by their path', async ({ page }) => {
    const allBoxes = page.locator('xpath=//input[@type="checkbox"]'); // every checkbox on the page
    const box1 = page.locator('xpath=//form[@id="checkboxes"]/input[1]'); // 1st input inside the form
    const box2 = page.locator('xpath=//form[@id="checkboxes"]/input[2]'); // 2nd input inside the form

    await expect(allBoxes).toHaveCount(2);

    await box2.uncheck(); // the same task as test 5, with XPath locators
    await box1.check();

    await expect(box1).toBeChecked();
    await expect(box2).not.toBeChecked();
  });

  test('9. XPath: find the box by its attribute  //input[@checked]', async ({ page }) => {
    const checkedBoxes = page.locator('xpath=//input[@checked]'); // inputs that HAVE the checked attribute

    await expect(checkedBoxes).toHaveCount(1); // only box 2 starts checked

    await page.getByRole('checkbox').nth(0).check(); // check box 1 as well

    await expect(checkedBoxes).toHaveCount(2); // this page updates the checked attribute when you click
    // Prefer toBeChecked() for checking a state. It is simpler and works on every page.
    // The attribute only changes like this because of this page's own script.
  });

  
});