import { Page, Locator, expect } from '@playwright/test';
import {wait, assert} from './';

export async function fillText(page: Page, locator: Locator, value: string) {
    await assert.assertVisible(locator);
    await locator.fill(value);
}

export async function click(page: Page, locator: Locator) {
  await assert.assertVisible(locator);
  await locator.click();
}

export async function getInnerText(locator: Locator): Promise<string> {
  await assert.assertVisible(locator);
  return await locator.innerText();
}

export async function selectOption(locator: Locator, value: string) {
  await assert.assertVisible(locator);
  await locator.selectOption(value);
}

export async function getInputValue(locator: Locator): Promise<string> {
  return await locator.inputValue();
}

export async function goToURL(page: Page, url: string) {
  await page.goto(url);
  await wait.waitForNetworkIdle(page);
}

export async function pressKey(page: Page, locator: Locator, key: string) {
    await assert.assertVisible(locator);
    await locator.press(key);
    await wait.waitForNetworkIdle(page);
}

export async function pressSequentially(page: Page, locator: Locator, keys: string) {
    await assert.assertVisible(locator);
    await locator.pressSequentially(keys);
    await wait.waitForNetworkIdle(page);
}

export async function hover(page: Page, locator: Locator) {
    await assert.assertVisible(locator);
    await locator.hover();
    await wait.waitForNetworkIdle(page);
}