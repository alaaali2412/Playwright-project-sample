import { Locator } from '@playwright/test';

/**
 * Returns the first locator that exists in the DOM
 * Throws error if none are found
 */
export async function getFirstExistingLocator(...locators: Locator[]): Promise<Locator> {
  for (const loc of locators) {
    if (await loc.count() > 0) return loc;
  }
  throw new Error('No locator found in DOM among the provided locators');
}
