import { Page, Locator, expect } from '@playwright/test';

export async function waitForVisibleElement(locator: Locator) {
  await locator.waitFor({ state: 'visible' });
}

export async function waitForHiddenElement(locator: Locator, timeout: number = 30000) {
  await locator.waitFor({ state: 'hidden', timeout });
}

export async function waitForNetworkIdle(page: Page) {
  await page.waitForLoadState('networkidle');
}

export async function waitForTimeout(page: Page, seconds: number) {
    await page.waitForTimeout( seconds * 1000);
}

export async function waitForURLToBeLoaded(page: Page, urlPart: string | RegExp) {
    await page.waitForURL(urlPart, { timeout: 30000 });
}

export async function waitForDetachedElement(locator: Locator, timeout: number = 30) {
    await locator.waitFor({ state: 'detached', timeout: (timeout * 1000)});
}

export async function waitForDomContentLoaded(page: Page) {
    await page.waitForLoadState('domcontentloaded');
}