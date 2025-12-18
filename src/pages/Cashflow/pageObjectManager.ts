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
import { MMSLoginPage } from '../MMS/mmsLoginPage';
import { MMSOtpPage } from '../MMS/mmsOtpPage';
import { MMSMerchantListingPage } from '../MMS/mmsMerchantListing';
import { MMSMerchantDetailsPage } from '../MMS/mmsMerchantDetails';
import { MMSMerchantUsersPage } from '../MMS/mmsMerchantUsersListing';
import { tempMailDropMailboxPage } from '../MailBox/tempMailDropMailbox';
import { CPResetPasswordPage } from '../CustomerPortal/CPResetPasswordPage';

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
    mmsLoginPage: MMSLoginPage;
    mmsOtpPage: MMSOtpPage;
    mmsMerchantListingPage: MMSMerchantListingPage;
    mmsMerchantDetailsPage: MMSMerchantDetailsPage;
    mmsMerchantUsersPage: MMSMerchantUsersPage;
    tempMailDropMailboxPage: tempMailDropMailboxPage;
    cpResetPasswordPage: CPResetPasswordPage;
    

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
        await use(new SettingsPage(page));
    },
    teamPage: async ({ page }, use) => {
        await use(new TeamPage(page));
    },
    approvalRulesPage: async ({ page }, use) => {
        await use(new ApprovalRulesPage(page));
    },  
    mmsLoginPage: async ({ page }, use) => {
        const mmsLoginPage = new MMSLoginPage(page);
        await use(mmsLoginPage);
    },
    mmsOtpPage: async ({ page }, use) => {
        const mmsOtpPage = new MMSOtpPage(page);
        await use(mmsOtpPage);
    },
    mmsMerchantListingPage: async ({ page }, use) => {
        const mmsMerchantListingPage = new MMSMerchantListingPage(page);
        await use(mmsMerchantListingPage);
    },
    mmsMerchantDetailsPage: async ({ page }, use) => {
        const mmsMerchantDetailsPage = new MMSMerchantDetailsPage(page);
        await use(mmsMerchantDetailsPage);
    },  
    mmsMerchantUsersPage: async ({ page }, use) => {
        const mMSMerchantUsersPage = new MMSMerchantUsersPage(page);
        await use(mMSMerchantUsersPage);
    },
    tempMailDropMailboxPage: async ({ page }, use) => {
        const tempMailDropMailboxPageInstance = new tempMailDropMailboxPage(page);
        await use(tempMailDropMailboxPageInstance);
    },
    cpResetPasswordPage: async ({ page }, use) => {
        const cpResetPasswordPage = new CPResetPasswordPage(page);
        await use(cpResetPasswordPage);
    }

});

test.beforeEach(async ({ loginPage }, testInfo) => {
    if (testInfo.file?.includes('SSO.spec.ts')) {
        return;
    }

    await test.step('Navigate to Login Page', async () => {
        await loginPage.navigateAndVerifyLoginPage();
    });
});


export const expect = test.expect;