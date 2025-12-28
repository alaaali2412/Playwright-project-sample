import { test as base } from '@playwright/test';
import { PageObjectManager } from '../pageObjectManager/PageObjectManager';
import 'dotenv/config';

export const test = base.extend<{ pom: PageObjectManager }>({
  pom: async ({ page }, use) => {
    await use(new PageObjectManager(page));
  },
});

test.beforeEach(async ({ pom }, testInfo) => {
  await pom.loginPage.navigateToLoginPage();
  const needsLoginPage = testInfo.annotations.some(a => a.type === 'loginPage');
  if (!needsLoginPage) return;
  await test.step('Navigate to Login Page', async () => {
    await pom.loginPage.verifyLoginPageIsDisplayed();
  });
});

export const expect = test.expect;
export const baseUrl = process.env.APP_BASE_URL;