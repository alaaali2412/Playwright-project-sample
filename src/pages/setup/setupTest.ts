import { test as base } from '@playwright/test';
import { PageObjectManager } from '../pageObjectManager/PageObjectManager';
import userCredentials from '../../testData/Cashflow/userCredentials';
import 'dotenv/config';

export const test = base.extend<{ pom: PageObjectManager }>({
  pom: async ({ page }, use) => {
    await use(new PageObjectManager(page));
  },
});

test.beforeEach(async ({ pom, }, testInfo) => {
  if (testInfo.title.includes('SSO')) return;
  await pom.loginPage.navigateToLoginPage();
});

export const expect = test.expect;
export const baseUrl = process.env.APP_BASE_URL;