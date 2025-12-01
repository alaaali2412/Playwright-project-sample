import { test as setup } from '@playwright/test';
import fs from 'fs';
import userCredentials from '../../src/testData/userCredentials';
import { LoginPage } from '../../src/pages/Cashflow/loginPage';
import { OtpPage } from '../../src/pages/Cashflow/otpPage';

const STORAGE_PATH = 'auth/login.json';

setup('Generate and save login storage state', async ({ page }) => {

  // If storage already exists, skip login
  if (fs.existsSync(STORAGE_PATH)) {
    console.log('Storage state already exists. Skipping login...');
    return;
  }

  const loginPage = new LoginPage(page);
  const otpPage = new OtpPage(page);

  // Navigate and login
  await page.goto('/');
  await loginPage.verifyLoginPageIsDisplayed();
  await loginPage.setEmail(userCredentials.ValidEmail);
  await loginPage.setPassword(userCredentials.ValidPassword);
  await loginPage.clickOnLoginButton();

  // OTP
  await otpPage.verifyOtpPageIsDisplayed();
  await otpPage.setOtp(userCredentials.ValidOTP);

  // Wait for dashboard
  await page.waitForLoadState('networkidle');

  // Save storage state
  await page.context().storageState({ path: STORAGE_PATH });
});

