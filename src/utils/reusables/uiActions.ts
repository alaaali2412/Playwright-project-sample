import { Page, Locator, expect } from '@playwright/test';
import { wait, assert } from './';
import userCredentials from '../../testData/Cashflow/userCredentials';

export async function fillText(page: Page, locator: Locator, value: string) {
  await assert.assertVisibleElement(locator);
  await locator.fill(value);
}

export async function click(page: Page, locator: Locator) {
  await assert.assertVisibleElement(locator);
  await locator.click();
}

export async function getTextFromElement(locator: Locator): Promise<string> {
  await assert.assertVisibleElement(locator);
  return await locator.innerText();
}

export async function selectOption(locator: Locator, value: string) {
  await assert.assertVisibleElement(locator);
  await locator.selectOption(value);
}

export async function goToURL(page: Page, url: string) {
  await page.goto(url);
  await wait.waitForNetworkIdle(page);
}

export async function pressKeyOnKeyboard(page: Page, locator: Locator, key: string) {
  await assert.assertVisibleElement(locator);
  await locator.press(key);
  await wait.waitForNetworkIdle(page);
}

export async function pressSequentiallyOnKeyboard(page: Page, locator: Locator, keys: string) {
  await assert.assertVisibleElement(locator);
  await locator.pressSequentially(keys);
  await wait.waitForNetworkIdle(page);
}

export async function hoverOnElement(page: Page, locator: Locator) {
  await assert.assertVisibleElement(locator);
  await locator.hover();
  await wait.waitForNetworkIdle(page);
}

export async function refreshPage(page: Page) {
    await page.reload();
    await wait.waitForDomContentLoaded(page);
}

export function extractPaymentIdFromUrl(url: string): string | null {
  const match = url.match(/\?id=([^#]+)/);
  return match ? match[1] : null;
}