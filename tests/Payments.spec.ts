import { test } from '../src/pages/Cashflow/pageObjectManager';
import testdata from '../src/testData/userCredentials';

test.describe('Payments Approval Tests @paymentsApproval', () => {
    test.use({ storageState: 'auth/login.json' });

    test('EE-213 EE-221 create and approve payment @approvePayment', async ({ sidebarPage, dashboardPage, settingsPage, approvalRulesPage, paymentsPage, paymentDetailsPage, otpPage }) => {

        let approvalRuleAmount;

        await test.step('change language on Dashboard page', async () => {
            await sidebarPage.switchPageLanguage();
        });

        await test.step('Verify Dashboard Page is Displayed', async () => {
            await dashboardPage.verifyDashboardPageIsDisplayed();
        });

        await test.step('navigate and verify settings page', async () => {
            await sidebarPage.navigateToSettings();
            await settingsPage.verifySettingsPageIsDisplayed();
        });

        await test.step('Navigate and verify Approval Rules Page', async () => {
            await settingsPage.navigateToApprovalRulesPage();
            await approvalRulesPage.verifyApprovalRulesPageIsDisplayed();
        });

        await test.step('verify at least one approval rule exists or create one', async () => {
            approvalRuleAmount = await approvalRulesPage.verifyAtLeastOneApprovalRuleExists();
        });

        await test.step('Navigate to Payments Page', async () => {
            await sidebarPage.navigateToPayments();
            await paymentsPage.verifyPaymentsPageIsDisplayed();
        });

        await test.step('Click on Send Money Button', async () => {
            await paymentsPage.clickOnSendMoneyButton();
        });

        await test.step('Select First Beneficiary', async () => {
            await paymentDetailsPage.selectFirstBeneficiaryFromList();
            await paymentDetailsPage.clickOnContinueButton();
        });

        await test.step('Fill Amount Greater than or equal to Approval Rule Amount', async () => {
            await paymentDetailsPage.fillAmountInput(approvalRuleAmount);
            await paymentDetailsPage.clickOnContinueButton();
        });

        await test.step('Complete Payment Details and Submit Payment for Approval', async () => {
            await paymentDetailsPage.selectWhenToSendOption();
            await paymentDetailsPage.clickOnContinueButton();
        });

        await test.step('Enter valid OTP to confirm adding beneficiary', async () => {
            await otpPage.verifyOtpWindowIsDisplayed();
            await otpPage.setOtp(testdata.ValidOTP);
        });
        await test.step('Verify Payment is Submitted for Approval', async () => {
            await paymentDetailsPage.verifyPaymentIsSubmittedForApproval();
        });
    });
});
