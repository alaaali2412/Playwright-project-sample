import { Page, Locator, expect } from '@playwright/test';

//URL ASSERTION
export async function assertUrlIncluded(page: Page, url: string | RegExp) {
  await expect(page).toHaveURL(url);
}

//ELEMENT ASSERTIONS
export async function assertVisibleElement(locator: Locator) {
  await expect(locator).toBeVisible();
}

export async function assertEnabledElement(locator: Locator) {
  await expect(locator).toBeEnabled();
}

export async function assertHiddenElement(locator: Locator) {
  await expect(locator).toBeHidden();
}

export async function assertDisabledElement(locator: Locator) {
  await expect(locator).toBeDisabled();
}

export async function assertTextInElement(locator: Locator, expected: string) {
    await expect(locator).toBeVisible();
    await expect(locator).toContainText(expected);
}

export function assertValueDecreasedByOne(first: number, second: number): void {
    if (second !== first - 1) {
        throw new Error(`Expected ${second} to be ${first - 1}`);
    }
}