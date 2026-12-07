// The int <-> byte array converter (/int-array-converter.html) gives the right answers.
import { test, expect, type Page } from '@playwright/test';

const bytes = (page: Page) => [1, 2, 3, 4, 5, 6, 7, 8].map((i) => page.locator(`#byte${i}`));

async function setBytes(page: Page, values: string[]) {
  const inputs = bytes(page);
  for (let i = 0; i < 8; i++) await inputs[i].fill(values[i]);
}
async function readBytes(page: Page) {
  return Promise.all(bytes(page).map((b) => b.inputValue()));
}

test.beforeEach(async ({ page }) => {
  await page.goto('/int-array-converter.html');
  // The page fills every field with 0 once its script (and jQuery) has loaded.
  await expect(page.locator('#result')).toHaveValue('0');
});

test('starts with zeros everywhere', async ({ page }) => {
  expect(await readBytes(page)).toEqual(Array(8).fill('0'));
});

test('bytes to int, decimal: 8 x 255 is the largest unsigned 64-bit number', async ({ page }) => {
  await setBytes(page, Array(8).fill('255'));
  await page.click('#convertToInt');
  await expect(page.locator('#result')).toHaveValue('18446744073709551615');
});

test('bytes to int, hex: 8 x ff gives the same number', async ({ page }) => {
  await page.selectOption('#byteFormat', 'hex');
  await setBytes(page, Array(8).fill('ff'));
  await page.click('#convertToInt');
  await expect(page.locator('#result')).toHaveValue('18446744073709551615');
});

test('bytes to int: the timestamp example from the post', async ({ page }) => {
  await setBytes(page, ['0', '0', '1', '140', '27', '60', '238', '110']);
  await page.click('#convertToInt');
  await expect(page.locator('#result')).toHaveValue('1701264027246');
});

test('int to bytes, decimal', async ({ page }) => {
  await page.fill('#result', '1701264027246');
  await page.click('#convertToArray');
  expect(await readBytes(page)).toEqual(['0', '0', '1', '140', '27', '60', '238', '110']);
});

test('int to bytes, hex', async ({ page }) => {
  await page.selectOption('#byteFormat', 'hex');
  await page.fill('#result', '1701264027246');
  await page.click('#convertToArray');
  expect(await readBytes(page)).toEqual(['0', '0', '1', '8c', '1b', '3c', 'ee', '6e']);
});

test('int to bytes: 1 and the largest number', async ({ page }) => {
  await page.fill('#result', '1');
  await page.click('#convertToArray');
  expect(await readBytes(page)).toEqual(['0', '0', '0', '0', '0', '0', '0', '1']);
  await page.fill('#result', '18446744073709551615');
  await page.click('#convertToArray');
  expect(await readBytes(page)).toEqual(Array(8).fill('255'));
});

test('round trip: int to bytes and back gives the same int', async ({ page }) => {
  await page.fill('#result', '9876543210123456789');
  await page.click('#convertToArray');
  await page.fill('#result', '');
  await page.click('#convertToInt');
  await expect(page.locator('#result')).toHaveValue('9876543210123456789');
});

test('Clear resets to 0, or 00 in hex', async ({ page }) => {
  await setBytes(page, Array(8).fill('7'));
  await page.click('#clear');
  expect(await readBytes(page)).toEqual(Array(8).fill('0'));
  await page.selectOption('#byteFormat', 'hex');
  await page.click('#clear');
  expect(await readBytes(page)).toEqual(Array(8).fill('00'));
});
