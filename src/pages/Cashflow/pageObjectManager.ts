import { test as base } from '@playwright/test';
import { LoginPage } from './loginPage';
import { OtpPage } from './otpPage';
import { SidebarPage } from './sidebarPage.ts';
import { DashboardPage } from './dashboardPage';
import { ForgotPasswordPage } from './forgotPasswordPage';
import { CPLoginPage } from '../CustomerPortal/CPLoginPage';
import { CPOtpPage } from '../CustomerPortal/CPOtpPage';
import { SettingsPage } from './settingsPages/settingsPage';
import { TeamPage } from './settingsPages/teamPage.ts';
import { ApprovalRulesPage } from './settingsPages/approvalRulesPage.ts';
import { BeneficiariesPage } from './beneficiariesPages/beneficiariesPage.ts';
import { ViewBeneficiaryPage } from './beneficiariesPages/viewBeneificiaryPage.ts';
import { PaymentDetailsPage } from './paymentDetailsPage.ts';
import { MMSLoginPage } from '../MMS/mmsLoginPage';
import { MMSOtpPage } from '../MMS/mmsOtpPage';
import { MMSMerchantListingPage } from '../MMS/mmsMerchantListing';
import { MMSMerchantDetailsPage } from '../MMS/mmsMerchantDetails';
import { MMSMerchantUsersPage } from '../MMS/mmsMerchantUsersListing';
import { tempMailDropMailboxPage } from '../MailBox/tempMailDropMailbox';
import { CPResetPasswordPage } from '../CustomerPortal/CPResetPasswordPage';
import { paymentsPage } from './payments';

type PageObjects = {
    loginPage: LoginPage;
    otpPage: OtpPage;
    sidebarPage: SidebarPage;
    dashboardPage: DashboardPage;
    settingsPage: SettingsPage;
    forgotPasswordPage: ForgotPasswordPage;
    cpLoginPage: CPLoginPage;
    cpOtpPage: CPOtpPage;
    teamPage: TeamPage;
    approvalRulesPage: ApprovalRulesPage;
    beneficiariesPage: BeneficiariesPage;
    viewBeneficiaryPage: ViewBeneficiaryPage;
    paymentDetailsPage: PaymentDetailsPage;
    mmsLoginPage: MMSLoginPage;
    mmsOtpPage: MMSOtpPage;
    mmsMerchantListingPage: MMSMerchantListingPage;
    mmsMerchantDetailsPage: MMSMerchantDetailsPage;
    mmsMerchantUsersPage: MMSMerchantUsersPage;
    tempMailDropMailboxPage: tempMailDropMailboxPage;
    cpResetPasswordPage: CPResetPasswordPage;
    paymentsPage: paymentsPage;
};

export const test = base.extend<PageObjects>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    otpPage: async ({ page }, use) => {
        await use(new OtpPage(page));
    },
    sidebarPage: async ({ page }, use) => {
        await use(new SidebarPage(page));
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
    beneficiariesPage: async ({ page }, use) => {
        await use(new BeneficiariesPage(page));
    },

    viewBeneficiaryPage: async ({ page }, use) => {
        await use(new ViewBeneficiaryPage(page));
    },

    paymentDetailsPage: async ({ page }, use) => {
        await use(new PaymentDetailsPage(page));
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
    },
    paymentsPage: async ({ page }, use) => {
        await use(new paymentsPage(page));
    }
});

test.beforeEach(async ({ loginPage }, testInfo) => {
    await loginPage.navigate();
    const needsLoginPage = testInfo.annotations.some(a => a.type === 'loginPage');
    if (!needsLoginPage) return;
    await test.step('Navigate to Login Page', async () => {
        await loginPage.verifyLoginPageIsDisplayed();
    });
});

export const expect = test.expect;
