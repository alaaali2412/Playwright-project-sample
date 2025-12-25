import { Page, Locator, expect } from '@playwright/test';

export async function assertUrl(page: Page, url: string | RegExp) {
  await expect(page).toHaveURL(url);
}

export async function assertVisible(locator: Locator) {
  await expect(locator).toBeVisible();
}

export async function assertEnabled(locator: Locator) {
  await expect(locator).toBeEnabled();
}

export async function assertHidden(locator: Locator) {
  await expect(locator).toBeHidden();
}

export async function assertText(locator: Locator, expected: string) {
  await expect(locator).toHaveText(expected);
}

export async function assertDisabled(locator: Locator) {
  await expect(locator).toBeDisabled();
}

export async function assertContainText(locator: Locator, expected: string) {
    await expect(locator).toBeVisible();
    await expect(locator).toContainText(expected);
}