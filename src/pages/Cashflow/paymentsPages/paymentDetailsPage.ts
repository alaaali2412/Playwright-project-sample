import { Locator, Page, expect, test } from "@playwright/test";
import { translate } from "../../../utils/translation";
import { ui, wait, assert } from '../../../utils/reusables';
import { getNextSunday } from "../../../utils/dateHelper";

export class PaymentDetailsPage {
    readonly page: Page;
    readonly receiverBeneficiaryName: Locator;
    readonly listedBeneficiaries: Locator;
    readonly continueButton: Locator;
    readonly continueButton2: Locator;
    readonly sendForApprovalButton: Locator;
    readonly amountInput: Locator;
    readonly successMessage: Locator;
    readonly paymentDoneMessage: Locator;
    readonly confirmPaymentButton: Locator;
    readonly scheduleForLaterOption: Locator;
    readonly scheduledDateInput: Locator;
    readonly reviewPageScheduledDate: Locator;
    readonly schedueledPaymentMessage: Locator;
    readonly reviewButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.receiverBeneficiaryName = page.getByTestId('move-money-beneficiary-name');
        this.listedBeneficiaries = page.locator('[data-testid*="move-money-item-beneficiary"]');
        this.continueButton = page.getByTestId('move-money-button-continue');
        this.continueButton2 = page.locator('button').filter({ hasText: translate('payments.continueButton') });
        this.sendForApprovalButton = page.locator('button').filter({ hasText: translate('payments.sendForApprovalButton') });
        this.amountInput = page.getByTestId('move-money-input-amount');
        this.successMessage = page.locator('p.the-toaster__title');
        this.paymentDoneMessage = page.getByTestId('move-money-pending-title');
        this.confirmPaymentButton = page.locator('button').filter({ hasText: translate('payments.confirmPaymentButton') });
        this.scheduleForLaterOption = page.locator('label[for="schedule"]');
        this.scheduledDateInput = page.locator('div[role="group"]');
        this.reviewPageScheduledDate = page.getByTestId('move-money-review-schedule-date');
        this.schedueledPaymentMessage = page.locator('p').filter({ hasText: translate('payments.scheduledPaymentMessage') });
        this.reviewButton = page.locator('button').filter({ hasText: translate('payments.reviewButton') });
    }

    async assertReceiverBeneficiaryNameAppearsInPaymentDetails() {
        await assert.assertVisibleElement(this.receiverBeneficiaryName);
    }

    async selectFirstBeneficiaryFromList() {
        await ui.click(this.page,this.listedBeneficiaries.first());
        await this.page.waitForTimeout(500);
    }

    async fillAmountInput(amount: string) {
        await ui.pressSequentiallyOnKeyboard(this.page,this.amountInput, amount+'00');        
    }

    async clickOnContinueButton() {
        await ui.click(this.page,this.continueButton);
        await wait.waitForNetworkIdle(this.page);
    }

    async verifyPaymentIsSubmittedForApproval() {
        await assert.assertTextInElement(this.successMessage, translate('payments.successApprovalPayment'));  
        await ui.refreshPage(this.page);
    }

    async verifyPaymentIsOnWayToRecipient() {
        await assert.assertTextInElement(this.paymentDoneMessage, translate('payments.paymentDoneMessage'));  
        await ui.click(this.page,this.confirmPaymentButton);
    }

    async verifyPaymentIsScheduled() {
        await assert.assertTextInElement(this.successMessage, translate('payments.successScheduledPayment'));
    }

    async verifyPaymentIsSentNow() {
        await assert.assertTextInElement(this.successMessage, translate('payments.successSentNowPayment'));
    }

    async verifyScheduledPaymentUpdated() {
        await assert.assertTextInElement(this.successMessage, translate('payments.successScheduledPaymentUpdated'));
    }
    async verifyScheduledPaymentUpdatedtoApproval() {
        await assert.assertTextInElement(this.successMessage, translate('payments.successScheduledPaymentUpdatedtoApproval'));
    }

    private async typeDateSegment(group: Locator, index: number, value: string) {
        await group.locator('div').nth(index).click();
        await this.page.keyboard.type(value);
    }

    async selectScheduleForLaterOption() {
        await ui.click(this.page,this.scheduleForLaterOption);
        await wait.waitForTimeout(this.page, 0.5);
    }

    async updateScheduledPaymentDate() {
        const { dd, mm, yyyy } = getNextSunday();
        await this.typeDateSegment(this.scheduledDateInput, 0, dd);
        await this.typeDateSegment(this.scheduledDateInput, 2, mm);
        await this.typeDateSegment(this.scheduledDateInput, 4, yyyy);
        await wait.waitForTimeout(this.page, 0.5);
    }

    async reviewPayment() {
        await ui.click(this.page,this.reviewButton);
        await wait.waitForTimeout(this.page, 2);
    }

    async confirmUpdateScheduledPayment() {
        await ui.click(this.page,this.continueButton2);
        await wait.waitForTimeout(this.page, 0.5);
    }

    async confirmUpdateScheduledPaymenttoApprovalPayment() {
        await ui.click(this.page,this.sendForApprovalButton);
        await wait.waitForTimeout(this.page, 0.5);
    }

    async assertScheduledPaymentMessage() {
        await assert.assertVisibleElement(this.schedueledPaymentMessage);
    }

    async assertSchduledDateInReviewPage() {
        const reviewPageDate = this.page.getByTestId('move-money-review-scheduled-date');
        await assert.assertVisibleElement(reviewPageDate);
        const { dd, yyyy } = getNextSunday();
        await assert.assertTextInElement(reviewPageDate, String(parseInt(dd)));
        await assert.assertTextInElement(reviewPageDate, yyyy);
    }
}
