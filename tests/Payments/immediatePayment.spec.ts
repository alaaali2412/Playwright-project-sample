import { test } from '../../src/pages/setup/setupTest';
import userCredentials from '../../src/testData/Cashflow/userCredentials';
import { d360Webhooks } from '../../src/API/d360Webhooks';
import { assert } from '../../src/utils/reusables';
import { ensureLoggedIn } from '../../src/utils/auth';

let senderReference: string;
let startId: string;
let processingPaymentsCountBefore: number;
let processingPaymentsCountAfter: number;
let actionRequiredCountBefore: number;
let actionRequiredCountAfter: number;

test.describe('Immediate Payments Tests @immediatePayments', () => {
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
            approvalRuleAmount = await pom.approvalRulesPage.getLessAmountThanApprovalRules();
            console.log('approvalRuleAmount', approvalRuleAmount);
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

        await test.step('Fill Amount less than the least Approval Rule Amount', async () => {
            await pom.paymentDetailsPage.fillAmountInput(approvalRuleAmount);
            await pom.paymentDetailsPage.clickOnContinueButton();
        });

        await test.step('Complete Payment Details', async () => {
            await pom.paymentDetailsPage.clickOnContinueButton();
        });

        await test.step('Enter valid OTP to confirm adding beneficiary', async () => {
            await pom.otpPage.verifyOtpWindowIsDisplayed();
            await pom.otpPage.setOtp(userCredentials.ValidOTP);
        });

        await test.step('Verify Payment is Successful', async () => {
            await pom.paymentDetailsPage.verifyPaymentIsOnWayToRecipient();
        });

    });

    test('EE-29 EE-31 Create successful immediate payment @immediatePaymentSuccess', async ({ pom }) => {

        await test.step('Go To Processing Tab', async () => {
            await pom.paymentsPage.goToPaymentTab('Processing');
        });

        await test.step('get number of processing payments', async () => {
            processingPaymentsCountBefore = await pom.paymentsPage.getPaymentsCount('Processing');
            console.log('processingPaymentsCountBefore', processingPaymentsCountBefore);
        });

        await test.step('Get payment details', async () => {
            const { reference, id } = await pom.paymentsPage.getPaymentDetails(pom.paymentsPage.getPaymentRows('Processing')!.first());
            senderReference = reference;
            startId = id;
        });

        await test.step('Change payment status to processed via D360 webhook', async () => {
            const d360WebhooksInstance = new d360Webhooks(pom.paymentsPage.page.request);
            await d360WebhooksInstance.sendD360Webhook("OutgoingTransferReceived", { senderReference });
        });

        await test.step('Verify number of processed payments decreased by 1', async () => {
            processingPaymentsCountAfter = await pom.paymentsPage.getPaymentsCount('Processing');
            assert.assertValueDecreasedByOne(processingPaymentsCountBefore, processingPaymentsCountAfter);
        });

        await test.step('Verify payment exists in processed tab', async () => {
            await pom.paymentsPage.goToPaymentTab('Processed');
            const { id: endId } = await pom.paymentsPage.getPaymentDetails(pom.paymentsPage.processedStatus.first());
            assert.assertEqualValues(startId, endId);
        });
    });

    test(' EE-30 Create failed immediate payment @immediatePaymentFailed', async ({ pom }) => {

        await test.step('Go To Processing Tab', async () => {
            await pom.paymentsPage.goToPaymentTab('Processing');
        });

        await test.step('get number of processing payments', async () => {
            processingPaymentsCountBefore = await pom.paymentsPage.getPaymentsCount('Processing');
            console.log('processingPaymentsCountBefore', processingPaymentsCountBefore);
        });

        await test.step('Get payment details', async () => {
            const { reference, id } = await pom.paymentsPage.getPaymentDetails(pom.paymentsPage.getPaymentRows('Processing')!.first());
            senderReference = reference;
            startId = id;
        });

        await test.step('Change payment status to failed via D360 webhook', async () => {
            const d360WebhooksInstance = new d360Webhooks(pom.paymentsPage.page.request);
            await d360WebhooksInstance.sendD360Webhook("OutgoingTransferFailed", { senderReference });
        });

        await test.step('Verify number of processed payments decreased by 1', async () => {
            processingPaymentsCountAfter = await pom.paymentsPage.getPaymentsCount('Processing');
            assert.assertValueDecreasedByOne(processingPaymentsCountBefore, processingPaymentsCountAfter);
        });

        await test.step('Verify payment exists in action required tab', async () => {
            await pom.paymentsPage.goToPaymentTab('Action Required');
            const { id: endId } = await pom.paymentsPage.getPaymentDetails(pom.paymentsPage.failedStatus.first());
            assert.assertEqualValues(startId, endId);
        });


    });

    test('EE-35 revert successful immediate payment @revertSubmittedPayment', async ({ pom }) => {

        await test.step('Go To Processing Tab', async () => {
            await pom.paymentsPage.goToPaymentTab('Processing');
        });

        await test.step('get number of processing payments', async () => {
            processingPaymentsCountBefore = await pom.paymentsPage.getPaymentsCount('Processing');
            console.log('processingPaymentsCountBefore', processingPaymentsCountBefore);
        });

        await test.step('Get payment details', async () => {
            const { reference, id } = await pom.paymentsPage.getPaymentDetails(pom.paymentsPage.getPaymentRows('Processing')!.first());
            senderReference = reference;
            startId = id;
        });

        await test.step('Change payment status to processed via D360 webhook', async () => {
            const d360WebhooksInstance = new d360Webhooks(pom.paymentsPage.page.request);
            await d360WebhooksInstance.sendD360Webhook("OutgoingTransferReceived", { senderReference });
        });

        await test.step('Verify number of processed payments decreased by 1', async () => {
            processingPaymentsCountAfter = await pom.paymentsPage.getPaymentsCount('Processing');
            assert.assertValueDecreasedByOne(processingPaymentsCountBefore, processingPaymentsCountAfter);
        });

        await test.step('Verify payment exists in processed tab', async () => {
            await pom.paymentsPage.goToPaymentTab('Processed');
            const { id: endId } = await pom.paymentsPage.getPaymentDetails(pom.paymentsPage.processedStatus.first());
            assert.assertEqualValues(startId, endId);
        });

        await test.step('Revert the submitted payment', async () => {
            actionRequiredCountBefore = await pom.paymentsPage.getPaymentsCount_WithoutRefresh('Action Required');
            const d360WebhooksInstance = new d360Webhooks(pom.paymentsPage.page.request);
            await d360WebhooksInstance.sendD360Webhook("OutgoingTransferReversed", { senderReference });
        });

        await test.step('Verify action required tab payments count increased', async () => {
            actionRequiredCountAfter = await pom.paymentsPage.getPaymentsCount('Action Required');
            assert.assertValueIncreasedByOne(actionRequiredCountBefore, actionRequiredCountAfter);
        });

        await test.step('Verify payment exists in action required tab', async () => {
            await pom.paymentsPage.goToPaymentTab('Action Required');
            const { id: thirdId } = await pom.paymentsPage.getPaymentDetails(pom.paymentsPage.returnedStatus.first());
            assert.assertEqualValues(startId, thirdId);
        });

    });
});