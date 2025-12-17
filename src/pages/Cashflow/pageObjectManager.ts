import { test as base } from '@playwright/test';
import { LoginPage } from './loginPage';
import { OtpPage } from './otpPage';
import { DashboardPage } from './dashboardPage';
import { ForgotPasswordPage } from './forgotPasswordPage';
import { CPLoginPage } from '../CustomerPortal/CPLoginPage';
import { CPOtpPage } from '../CustomerPortal/CPOtpPage';
import { SettingsPage } from './settingsPages/settingsPage';
import { TeamPage } from './settingsPages/teamPage.ts';
import { ApprovalRulesPage } from './settingsPages/approvalRulesPage.ts';

type PageObjects = {
    loginPage: LoginPage;
    otpPage: OtpPage;
    dashboardPage: DashboardPage;
    settingsPage: SettingsPage;
    forgotPasswordPage: ForgotPasswordPage;
    cpLoginPage: CPLoginPage;
    cpOtpPage: CPOtpPage;
    teamPage: TeamPage;
    approvalRulesPage: ApprovalRulesPage;
};

export const test = base.extend<PageObjects>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    otpPage: async ({ page }, use) => {
        await use(new OtpPage(page));
    },

    dashboardPage: async ({ page }, use) => {
        await use(new DashboardPage(page));
    },

    forgotPasswordPage: async ({ page }, use) => {
        await use(new ForgotPasswordPage(page));
    },

    cpLoginPage: async ({ page }, use) => {
        await use(new CPLoginPage(page));
    },

    cpOtpPage: async ({ page }, use) => {
        await use(new CPOtpPage(page));
    },

    settingsPage: async ({ page }, use) => {
        await use(new SettingsPage(page));
    },
    teamPage: async ({ page }, use) => {
        await use(new TeamPage(page));
    },
    approvalRulesPage: async ({ page }, use) => {
        await use(new ApprovalRulesPage(page));
    },  
});

test.beforeEach(async ({ page }) => {
     await test.step('Navigate to Login Page', async () => {
    await page.goto('/');
     });
});

export const expect = test.expect;
