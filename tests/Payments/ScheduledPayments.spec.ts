import { test } from '../../src/pages/setup/setupTest';
import testdata from '../../src/testData/Cashflow/userCredentials';
import { ensureLoggedIn } from '../../src/utils/auth';

test.describe('Scheduled Payments Tests @scheduledPayments', () => {
    test.use({ storageState: 'auth/login.json' });
    let approvalRuleAmount;

    test.beforeEach(async ({ pom }) => {

        await ensureLoggedIn(pom);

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
            approvalRuleAmount = await pom.approvalRulesPage.getLessAmountThanApprovalRules();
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
            await pom.paymentDetailsPage.selectScheduleForLaterOption();
            await pom.paymentDetailsPage.updateScheduledPaymentDate();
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
            await pom.paymentDetailsPage.verifyPaymentIsScheduled();
        });

    });

    test('EE-364 EE-417 EE-418 EE-425 EE-1246 EE-1351 EE-1577 EE-1649 EE-2136 Create scheduled payment and send it now @sendNowScheduledPayment', async ({ pom }) => {

        await test.step('Go To scheduled Tab', async () => {
            await pom.paymentsPage.goToPaymentTab('Scheduled');
        });

        await test.step('Click send now', async () => {
            await pom.scheduledTab.sendNowScheduledPayment();
            await pom.scheduledTab.confirmSendNow();
        });

        await test.step('Continue OTP verification', async () => {
            await pom.otpPage.verifyOtpWindowIsDisplayed();
            await pom.otpPage.setOtp(testdata.ValidOTP);
        });
        
        await test.step('Verify payment is sent now and moved to processing tab', async () => {
            await pom.paymentDetailsPage.verifyPaymentIsSentNow();
            await pom.paymentsPage.verifyPaymentTabIsDisplayed('Processing');
        });

    });

    test('EE-1244 Create scheduled payment and update to non approval amount @updateScheduledPaymentNonApproval', async ({ pom }) => {

        await test.step('Go To scheduled Tab', async () => {
            await pom.paymentsPage.goToPaymentTab('Scheduled');
        });

        await test.step('Click edit payment', async () => {
            await pom.scheduledTab.editScheduledPayment();
        });

        await test.step('Update payment', async () => {
            await pom.scheduledTab.updatePaymentAmount(approvalRuleAmount - 1);
            await pom.paymentDetailsPage.updateScheduledPaymentDate();
            await pom.paymentDetailsPage.reviewPayment();
            await pom.paymentDetailsPage.confirmUpdateScheduledPayment();
        });

        await test.step('Continue OTP verification', async () => {
            await pom.otpPage.verifyOtpWindowIsDisplayed();
            await pom.otpPage.setOtp(testdata.ValidOTP);
        });

        await test.step('Verify payment is updated and still in scheduled tab', async () => {
            await pom.paymentDetailsPage.verifyScheduledPaymentUpdated();
            await pom.paymentsPage.verifyPaymentTabIsDisplayed('Scheduled');
        });

    });

    test('EE-1243 Create scheduled payment and update to approval amount @updateScheduledPaymentApproval', async ({ pom }) => {

        await test.step('Go To scheduled Tab', async () => {
            await pom.paymentsPage.goToPaymentTab('Scheduled');
        });

        await test.step('Click edit payment', async () => {
            await pom.scheduledTab.editScheduledPayment();
        });

        await test.step('Update payment to approval payment', async () => {
            await pom.scheduledTab.updatePaymentAmount(approvalRuleAmount + 100);
            await pom.paymentDetailsPage.updateScheduledPaymentDate();
            await pom.paymentDetailsPage.reviewPayment();
            await pom.paymentDetailsPage.confirmUpdateScheduledPaymenttoApprovalPayment();
        });

        await test.step('Continue OTP verification', async () => {
            await pom.otpPage.verifyOtpWindowIsDisplayed();
            await pom.otpPage.setOtp(testdata.ValidOTP);
        });

        await test.step('Verify payment is updated and still in pending approval tab', async () => {
            await pom.paymentDetailsPage.verifyScheduledPaymentUpdatedtoApproval();
            await pom.paymentsPage.verifyPaymentTabIsDisplayed('Pending Approval');
        });

    });

});

