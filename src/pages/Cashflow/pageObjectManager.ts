import { test as base } from '@playwright/test';
import { LoginPage } from './loginPage';
import { OtpPage } from './otpPage';
import { DashboardPage } from './dashboardPage';
import { ForgotPasswordPage } from './forgotPasswordPage';
import { CPLoginPage } from '../CustomerPortal/CPLoginPage';
import { CPOtpPage } from '../CustomerPortal/CPOtpPage';
import { SettingsPage } from './settingsPage';

type PageObjects = {
    loginPage: LoginPage;
    otpPage: OtpPage;
    dashboardPage: DashboardPage;
    settingsPage: SettingsPage;
    forgotPasswordPage: ForgotPasswordPage;
    cpLoginPage: CPLoginPage;
    cpOtpPage: CPOtpPage;

};

export const test = base.extend<PageObjects>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },
    otpPage: async ({ page }, use) => {
        const otpPage = new OtpPage(page);
        await use(otpPage);
    },
    dashboardPage: async ({ page }, use) => {
        const dashboardPage = new DashboardPage(page);
        await use(dashboardPage);
    },
    forgotPasswordPage: async ({ page }, use) => {
        const forgotPasswordPage = new ForgotPasswordPage(page);
        await use(forgotPasswordPage);
    },
    cpLoginPage: async ({ page }, use) => {
        const cpLoginPage = new CPLoginPage(page);
        await use(cpLoginPage);
    },
    cpOtpPage: async ({ page }, use) => {
        const cpOtpPage = new CPOtpPage(page);
        await use(cpOtpPage);
    },
    settingsPage: async ({ page }, use) => {
        const settingsPage = new SettingsPage(page);
        await use(settingsPage);
    }
});

test.beforeEach(async ({ loginPage }) => {
    await test.step('Navigate to Login Page', async () => {
        await loginPage.navigateAndVerifyLoginPage();
    });
});


export const expect = test.expect;