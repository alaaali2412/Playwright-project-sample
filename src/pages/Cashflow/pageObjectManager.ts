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
import { TempMailDropMailboxPage } from '../MailBox/tempMailDropMailbox';
import { CPResetPasswordPage } from '../CustomerPortal/CPResetPasswordPage';
import { AuthorizationSsoPage } from '../CustomerPortal/authorizationSSOPage.ts';
import { CPMobileRegistrationPage } from '../CustomerPortal/CPMobileRegistrationPage.ts';
import { RolesPage } from './settingsPages/rolesPage.ts';
import { AddMemberPage } from './settingsPages/Members/addMemberPage.ts';
import { MailpitMailbox } from '../MailBox/mailpitMailbox.ts';
import { ActivationMemberPage } from './settingsPages/Members/activationMemberPage.ts';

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
    tempMailDropMailboxPage: TempMailDropMailboxPage;
    cpResetPasswordPage: CPResetPasswordPage;
    authorizationSsoPage: AuthorizationSsoPage;
    cpMobileRegistrationPage: CPMobileRegistrationPage;
    rolesPage: RolesPage;
    addMemberPage: AddMemberPage;
    mailpitMailbox: MailpitMailbox;
    activationMemberPage: ActivationMemberPage;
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
        await use(new MMSLoginPage(page));
    },
    mmsOtpPage: async ({ page }, use) => {
        await use(new MMSOtpPage(page));
    },
    mmsMerchantListingPage: async ({ page }, use) => {
        await use(new MMSMerchantListingPage(page));
    },
    mmsMerchantDetailsPage: async ({ page }, use) => {
        await use(new MMSMerchantDetailsPage(page));
    },
    mmsMerchantUsersPage: async ({ page }, use) => {
        await use(new MMSMerchantUsersPage(page));
    },
    tempMailDropMailboxPage: async ({ page }, use) => {
        await use(new TempMailDropMailboxPage(page));
    },
    cpResetPasswordPage: async ({ page }, use) => {
        await use(new CPResetPasswordPage(page));
    },
    authorizationSsoPage: async ({ page }, use) => {
        await use(new AuthorizationSsoPage(page));
    },
    cpMobileRegistrationPage: async ({ page }, use) => {
        await use(new CPMobileRegistrationPage(page));
    },
    rolesPage: async ({ page }, use) => {
        await use(new RolesPage(page));
    },
    addMemberPage: async ({ page }, use) => {
        await use(new AddMemberPage(page));
    },
    mailpitMailbox: async ({ page }, use) => {
        await use(new MailpitMailbox(page));
    },
    activationMemberPage: async ({ page }, use) => {
        await use(new ActivationMemberPage(page));
    }

});

test.beforeEach(async ({ loginPage }, testInfo) => {
    if (testInfo.file?.includes('SSO')) {
        return;
    }
    await test.step('Navigate to Login Page', async () => {
        await loginPage.navigateAndVerifyLoginPage();
    });
});

export const expect = test.expect;
