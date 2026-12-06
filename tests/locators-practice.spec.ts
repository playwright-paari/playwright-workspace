import { test, expect } from '@playwright/test';

/**
 * LOCATORS + ACTIONS on the W3Schools practice page
 * https://www.w3schools.com/playwright/practice/actions.html
 *
 *   A LOCATOR  = "which element do I mean?"      page.getByRole('button', { name: 'Click me' })
 *   An ACTION  = "what do I do with it?"         .click()   .fill('text')   .hover()   .dragTo(...)
 *   An ASSERT  = "what should be true now?"      await expect(locator).toHaveText('Clicked')
 *
 *   await page.getByRole('button', { name: 'Click me' }).click();
 *             \_______________locator_______________/ \_action_/
 *
 * Locator order (best first): getByRole > getByText > getByLabel > getByPlaceholder
 *                             > getByAltText > getByTitle > getByTestId > locator('css')
 *
 * Run all:        npx playwright test tests/locators-practice.spec.ts
 * Watch browser:  npx playwright test tests/locators-practice.spec.ts --headed
 * Pick tests:     npx playwright test tests/locators-practice.spec.ts --ui
 */
const PAGE_URL = 'https://www.w3schools.com/playwright/practice/actions.html';

test.beforeEach(async ({ page }) => {
  await page.goto(PAGE_URL); // every test starts on a fresh page
});

// ============================================================================
// PART 1: FINDING ELEMENTS (one locator type per test)
// ============================================================================
test.describe('Part 1: locators', () => {
  test('1. getByRole: the kind of element + its name', async ({ page }) => {
    // heading: <h1>Actions</h1>
    await expect(page.getByRole('heading', { name: 'Actions', level: 1 })).toBeVisible();

    // button: <button>Click me</button>
    await expect(page.getByRole('button', { name: 'Click me' })).toBeVisible();

    // link: <a href="todo.html">Todo</a>
    await expect(page.getByRole('link', { name: 'Todo' })).toHaveAttribute('href', 'todo.html');
  });

  test('2. getByRole + chaining: search only INSIDE the navigation bar', async ({ page }) => {
    const navLinks = page.getByRole('navigation').getByRole('link');

    await expect(navLinks).toHaveCount(5);
    await expect(navLinks).toHaveText(['Practice Home', 'Login', 'Todo', 'Form', 'Shop']);
  });

  test('3. getByText: the text you can see on the page', async ({ page }) => {
    await expect(page.getByText('Not clicked yet')).toBeVisible();
    await expect(page.getByText('Hover over me')).toBeVisible();
    await expect(page.getByText('Write tests')).toBeVisible();
  });

  test('4. getByText matches PART of a text: "Done" finds 2 elements', async ({ page }) => {
    // 1) the column title "Done"   2) the sentence "0 cards done"  (not case sensitive, part of the text)
    await expect(page.getByText('Done')).toHaveCount(2);

    // Fix A: whole text only
    await expect(page.getByText('Done', { exact: true })).toHaveCount(1);

    // Fix B: be specific about the kind of element
    await expect(page.getByRole('heading', { name: 'Done' })).toBeVisible();
  });

  test('5. getByLabel: a field by the label next to it', async ({ page }) => {
    // <label for="notes">Notes</label> <textarea id="notes">
    const notes = page.getByLabel('Notes');

    await notes.fill('Buy milk');
    await expect(notes).toHaveValue('Buy milk');
  });

  test('6. getByLabel also finds elements that have an aria-label', async ({ page }) => {
    // <div id="todo-col" aria-label="To do"> ... </div>
    await expect(page.getByLabel('To do')).toBeVisible();
    await expect(page.getByLabel('To do').getByText('Write tests')).toBeVisible();
    await expect(page.getByLabel('Done')).toBeVisible();
  });

  test('7. getByAltText: an image by its alt text', async ({ page }) => {
    // <img alt="Green circle">
    await expect(page.getByAltText('Green circle')).toBeVisible();
  });

  test('8. getByTitle: an element by its title attribute', async ({ page }) => {
    // <span title="Notes saved today">0</span>
    await expect(page.getByTitle('Notes saved today')).toHaveText('0');
  });

  test('9. getByTestId: the element the developers marked for testing', async ({ page }) => {
    // <p data-testid="click-result">Not clicked yet</p>
    await expect(page.getByTestId('click-result')).toHaveText('Not clicked yet');
    await expect(page.getByTestId('note-status')).toHaveText('No note saved');
    await expect(page.getByTestId('done-count')).toHaveText('0 cards done');
    await expect(page.getByTestId('saved-total')).toHaveText('0');
  });

  test('10. getByRole("status"): an element with role="status"', async ({ page }) => {
    // <p data-testid="note-status" role="status">No note saved</p>
    await expect(page.getByRole('status')).toHaveText('No note saved');
  });

  test('11. locator(css): last choice, when nothing above fits', async ({ page }) => {
    await expect(page.locator('#clicker')).toHaveText('Click me'); // # = id
    await expect(page.locator('.card')).toHaveCount(2); // . = class
    await expect(page.locator('#todo-col .card')).toHaveCount(2); // a .card INSIDE #todo-col
    await expect(page.locator('#done-col .card')).toHaveCount(0);
    await expect(page.locator('[data-testid=done-count]')).toHaveText('0 cards done'); // [attribute=value]
  });

  test('12. many matches: first, last, nth, filter', async ({ page }) => {
    const cards = page.locator('.card');

    await expect(cards.first()).toHaveText('Write tests');
    await expect(cards.nth(1)).toHaveText('Run tests'); // nth starts at 0
    await expect(cards.last()).toHaveText('Run tests');
    await expect(cards.filter({ hasText: 'Run' })).toHaveCount(1);
  });
});

// ============================================================================
// PART 2: LOCATORS + ACTIONS (find it, then do something with it)
// ============================================================================
test.describe('Part 2: actions', () => {
  test('click', async ({ page }) => {
    await page.getByRole('button', { name: 'Click me' }).click();

    await expect(page.getByTestId('click-result')).toHaveText('Clicked');
  });

  test('double click', async ({ page }) => {
    await page.getByRole('button', { name: 'Click me' }).dblclick();

    await expect(page.getByTestId('click-result')).toHaveText('Double-clicked');
  });

  test('right click', async ({ page }) => {
    await page.getByRole('button', { name: 'Click me' }).click({ button: 'right' });

    await expect(page.getByTestId('click-result')).toHaveText('Right-clicked');
  });

  test('hover: the tooltip appears and disappears', async ({ page }) => {
    const tooltip = page.getByRole('tooltip'); // hidden at the start

    await expect(tooltip).toBeHidden();

    await page.getByText('Hover over me').hover();
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveText('Tooltips appear when you hover.');

    await page.getByRole('heading', { name: 'Actions' }).hover(); // move the mouse away
    await expect(tooltip).toBeHidden();
  });

  test('fill + click: the Save button is disabled until you type', async ({ page }) => {
    const notes = page.getByLabel('Notes');
    const saveButton = page.getByRole('button', { name: 'Save note' });

    await expect(saveButton).toBeDisabled();

    await notes.fill('Buy milk');
    await expect(saveButton).toBeEnabled();

    await saveButton.click();

    await expect(page.getByTestId('note-status')).toHaveText('Note saved: Buy milk');
    await expect(page.getByTestId('saved-total')).toHaveText('1');
    await expect(notes).toHaveValue(''); // the box is cleared
    await expect(saveButton).toBeDisabled(); // and the button is disabled again
  });

  test('keyboard: Ctrl+Enter saves the note too', async ({ page }) => {
    const notes = page.getByLabel('Notes');

    await notes.fill('Call Maya');
    await notes.press('Control+Enter');

    await expect(page.getByTestId('note-status')).toHaveText('Note saved: Call Maya');
  });

  test('drag and drop: move a card from "To do" to "Done"', async ({ page }) => {
    const todoColumn = page.getByLabel('To do');
    const doneColumn = page.getByLabel('Done');

    await todoColumn.getByText('Write tests').dragTo(doneColumn);

    await expect(page.getByTestId('done-count')).toHaveText('1 card done');
    await expect(doneColumn.getByText('Write tests')).toBeVisible();
    await expect(todoColumn.locator('.card')).toHaveCount(1);

    await todoColumn.getByText('Run tests').dragTo(doneColumn);

    await expect(page.getByTestId('done-count')).toHaveText('2 cards done');
    await expect(doneColumn.locator('.card')).toHaveCount(2);
  });
});