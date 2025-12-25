import { Page, Locator, expect } from '@playwright/test';

export async function waitForVisible(locator: Locator) {
  await locator.waitFor({ state: 'visible' });
}

export async function waitForHidden(locator: Locator, timeout: number = 30000) {
  await locator.waitFor({ state: 'hidden', timeout });
}

export async function waitForNetworkIdle(page: Page) {
  await page.waitForLoadState('networkidle');
}

export async function waitForTimeout(page: Page, seconds: number) {
    await page.waitForTimeout( seconds * 1000);
}

export async function waitForURL(page: Page, urlPart: string | RegExp) {
    await page.waitForURL(urlPart);
}

export async function waitForDetached(locator: Locator, timeout: number = 30) {
    await locator.waitFor({ state: 'detached', timeout: (timeout * 1000)});
}