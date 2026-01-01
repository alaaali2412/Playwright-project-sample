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
  // const currentUrl = pom.loginPage.page.url();
  // if (currentUrl.includes('/login')) {
    
  //           await test.step('Verify navigation to Login Page', async () => {
  //               await pom.loginPage.verifyLoginPageIsDisplayed();
  //           });
    
  //           await test.step('Check Login Button is Disabled by default', async () => {
  //               await pom.loginPage.checkDimmedLoginButton();
  //           });
    
  //           await test.step('Login with valid credentials and verify OTP page displayed', async () => {
  //               await pom.loginPage.loginWithCredentials(pom.loginPage, userCredentials.ValidEmail, userCredentials.ValidPassword);
  //               await pom.otpPage.verifyOtpPageIsDisplayed();
  //           });
    
  //           await test.step('Enter Valid OTP on OTP page', async () => {
  //               await pom.otpPage.setOtp(userCredentials.ValidOTP);
  //           });
    
  //           await test.step('change language on Dashboard page', async () => {
  //               await pom.sidebarPage.switchPageLanguage();
  //           });
    
  //           await test.step('Verify Dashboard Page is Displayed', async () => {
  //               await pom.dashboardPage.verifyDashboardPageIsDisplayed();
  //           });
    
  //           await test.step('Save Storage State after successful login', async () => {
  //               await pom.loginPage.saveStorageState();
  //           });
            
  //       }
});

export const expect = test.expect;
export const baseUrl = process.env.APP_BASE_URL;