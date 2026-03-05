import { test } from '../../src/pages/setup/setupTest';
import testdata from '../../src/testData/Cashflow/userCredentials';
import { ensureLoggedIn } from '../../src/utils/auth';

test.describe('Scheduled Approved Payments Tests @scheduledApprovedPayments', () => {
    test.use({ storageState: 'auth/login.json' });

    test.beforeEach(async ({ pom }) => {

        await ensureLoggedIn(pom);
        let approvalRuleAmount;

        await test.step('change language on Dashboard page', async () => {
            await pom.sidebarPage.switchPageLanguage();
        });

        await test.step('Verify Dashboard Page is Displayed', async () => {
            await pom.dashboardPage.verifyDashboardPageIsDisplayed();
        });

        await test.step('navigate and verify settings page', async () => {
            await pom.sidebarPage.navigateToSettings();
            await pom.settingsSideBarMenu.verifySettingsPageIsDisplayed();
        });

        await test.step('Navigate and verify Approval Rules Page', async () => {
            await pom.settingsSideBarMenu.navigateToApprovalRulesPage();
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
            await pom.paymentsPage.goToPaymentTab('Send Money');
        });

        await test.step('Select First Beneficiary', async () => {
            await pom.paymentDetailsPage.selectFirstBeneficiaryFromList();
            await pom.paymentDetailsPage.clickOnContinueButton();
        });

        await test.step('Fill Amount Greater than or equal to Approval Rule Amount', async () => {
            await pom.paymentDetailsPage.fillAmountInput(approvalRuleAmount);
        });
        await test.step('Set Scheduled Payment Date', async () => {
            await pom.paymentDetailsPage.setScheduledPaymentDate();
            await pom.paymentDetailsPage.assertScheduledPaymentMessage();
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

    test('EE-33 EE-363 EE-458 EE-470 EE-472 EE-497 EE-499 EE-503 Create and approve pending scheduled payment @approveScheduledPayment', async ({ pom }) => {

        await test.step('Go To Pending Approval Tab', async () => {
            await pom.paymentsPage.goToPaymentTab('Pending Approval');
        });

        await test.step('Approve the Pending Payment', async () => {
            await pom.pendingApprovalTab.approveFirstPendingPayment();
        });

        await test.step('Verify Payment is Approved Successfully', async () => {
            await pom.pendingApprovalTab.verifyScheduledPaymentIsApproved();
            await pom.paymentsPage.verifyPaymentTabIsDisplayed('Scheduled');
        });

        await test.step('Verify send now option not available', async () => {
            await pom.scheduledTab.assertSendNowOptionNotAvailable();
        });

    });

});

