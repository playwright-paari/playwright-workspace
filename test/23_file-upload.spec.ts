import { test, expect } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

// Windows: E:\playwright\fileCheck   Mac: ~/playwright/fileCheck
// Run: npx playwright test tests/23_file-upload.spec.ts --headed --workers=1 --reporter=list

const FOLDER = process.platform === 'win32'
  ? 'E:\\playwright\\fileCheck'
  : path.join(os.homedir(), 'playwright', 'fileCheck');
const FILE = path.join(FOLDER, 'Demo.txt');

test.beforeAll(async () => {
  fs.mkdirSync(FOLDER, { recursive: true });
  fs.writeFileSync(FILE, 'Demo');
});

test.beforeEach(async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload');
});

test('file is created with text Demo', async () => {
  expect(fs.existsSync(FILE)).toBe(true);
  expect(fs.readFileSync(FILE, 'utf-8')).toBe('Demo');
});

test('upload Demo.txt', async ({ page }) => {
  await page.locator('#file-upload').setInputFiles(FILE);
  await expect(page.locator('#file-upload')).toHaveValue(/Demo\.txt/);

  await page.getByRole('button', { name: 'Upload' }).click();

  await expect(page.getByRole('heading', { name: 'File Uploaded!' })).toBeVisible();
  await expect(page.locator('#uploaded-files')).toHaveText('Demo.txt');
});