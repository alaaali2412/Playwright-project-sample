import { test as base } from '@playwright/test';
import { LoginPage } from './loginPage';
import { OtpPage } from './otpPage';
import { DashboardPage } from './dashboardPage';

type PageObjects = {
    loginPage: LoginPage;
    otpPage: OtpPage;
    dashboardPage: DashboardPage;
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
});

export const expect = test.expect;