import { test } from '../../src/pages/setup/setupTest';
import testdata from '../../src/testData/Cashflow/userCredentials';

test.describe('Payments Approval Tests @paymentsApproval', () => {
    test.use({ storageState: 'auth/login.json' });

    test.beforeEach(async ({ pom }) => {

        await test.step('change language on Dashboard page', async () => {
            await pom.sidebarPage.switchPageLanguage();
        });

        await test.step('Verify Dashboard Page is Displayed', async () => {
            await pom.dashboardPage.verifyDashboardPageIsDisplayed();
        });

    });

    test('create pending approval payment @createPendingApprovalPayment', async ({ pom }) => {

        let approvalRuleAmount;

        await test.step('navigate and verify settings page', async () => {
            await pom.sidebarPage.navigateToSettings();
            await pom.settingsPage.verifySettingsPageIsDisplayed();
        });

        await test.step('Navigate and verify Approval Rules Page', async () => {
            await pom.settingsPage.navigateToApprovalRulesPage();
            await pom.approvalRulesPage.verifyApprovalRulesPageIsDisplayed();
        });

        await test.step('verify at least one approval rule exists or create one', async () => {
            approvalRuleAmount = await pom.approvalRulesPage.verifyAtLeastOneApprovalRuleExists();
        });

        await test.step('Navigate to Payments Page', async () => {
            await pom.sidebarPage.navigateToPayments();
            await pom.paymentsPage.verifyPaymentsPageIsDisplayed();
        });

        await test.step('Click on Send Money Button', async () => {
            await pom.paymentsPage.goToPage('Send Money');
        });

        await test.step('Select First Beneficiary', async () => {
            await pom.paymentDetailsPage.selectFirstBeneficiaryFromList();
            await pom.paymentDetailsPage.clickOnContinueButton();
        });

        await test.step('Fill Amount Greater than or equal to Approval Rule Amount', async () => {
            await pom.paymentDetailsPage.fillAmountInput(approvalRuleAmount);
            await pom.paymentDetailsPage.clickOnContinueButton();
        });

        await test.step('Complete Payment Details and Submit Payment for Approval', async () => {
            await pom.paymentDetailsPage.clickOnContinueButton();
        });

        await test.step('Enter valid OTP to confirm adding beneficiary', async () => {
            await pom.otpPage.verifyOtpWindowIsDisplayed();
            await pom.otpPage.setOtp(testdata.ValidOTP);
        });

        await test.step('Verify Payment is Submitted for Approval', async () => {
            await pom.paymentDetailsPage.verifyPaymentIsSubmittedForApproval();
        });

    });

    test('EE-213 EE-221 approve pending payment @approvePendingPayment', async ({ pom }) => {

        await test.step('Navigate to Payments Page', async () => {
            await pom.sidebarPage.navigateToPayments();
            await pom.paymentsPage.verifyPaymentsPageIsDisplayed();
        });

        await test.step('Go To Pending Approval Tab', async () => {
            await pom.paymentsPage.goToPage('Pending Approval');
        });

        await test.step('Approve the Pending Payment', async () => {
            await pom.pendingApprovalTab.approveFirstPendingPayment();
        });

        await test.step('Verify Payment is Approved Successfully', async () => {
            await pom.pendingApprovalTab.verifyApprovalSuccessMessage();
            await pom.paymentsPage.verifyTabIsDisplayed('Processing');
        });

    });

    test('EE-36 EE-221 reject pending payment @rejectPendingPayment', async ({ pom }) => {

        await test.step('Navigate to Payments Page', async () => {
            await pom.sidebarPage.navigateToPayments();
            await pom.paymentsPage.verifyPaymentsPageIsDisplayed();
        });

        await test.step('Go To Pending Approval Tab', async () => {
            await pom.paymentsPage.goToPage('Pending Approval');
        });

        await test.step('Reject the Pending Payment', async () => {
            await pom.pendingApprovalTab.rejectFirstPendingPayment();
        });

        await test.step('Assert Empty Reject Reason is not Accepted', async () => {
            await pom.pendingApprovalTab.assertEmptyRejectReasonNotAccepted();
        });

        await test.step('Confirm Rejection with Valid Reason', async () => {
            await pom.pendingApprovalTab.confirmRejection();
        });

        await test.step('Verify Payment is Rejected Successfully', async () => {
            await pom.pendingApprovalTab.verifyRejectionSuccessMessage();
            await pom.paymentsPage.verifyTabIsDisplayed('History');
        });

    });
});
