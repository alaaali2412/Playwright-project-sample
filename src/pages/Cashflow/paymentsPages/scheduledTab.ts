import { Locator, Page, expect, test } from "@playwright/test";
import { translate } from "../../../utils/translation";
import { ui, wait, assert } from '../../../utils/reusables';

export class ScheduledTab {
    readonly page: Page;
    readonly firstSendNowButton: Locator;
    readonly firstThreeDotsButton: Locator;
    readonly confrimSendNowButton: Locator;
    readonly successMessage: Locator;
    readonly editPaymentButton: Locator;
    readonly newPaymentAmountInput: Locator;

    constructor(page: Page) {
        this.firstSendNowButton = page.locator('[data-testid="payments-button-send-now"]:visible').first();
        this.firstThreeDotsButton = page.locator('[data-testid="payments-button-actions"]:visible').first();
        this.confrimSendNowButton = page.getByTestId('payments-modal-button-continue');
        this.successMessage = page.locator('p.the-toaster__title');
        this.editPaymentButton = page.locator('[data-testid="payments-button-edit"]:visible').first();
        this.newPaymentAmountInput = page.locator('[name="amount"]');
    }

    async assertSendNowOptionNotAvailable() {
        await expect(this.firstThreeDotsButton).toBeVisible();
        await this.firstThreeDotsButton.click();
        await expect(this.firstSendNowButton).not.toBeVisible();
    }


    async verifyScheduledPaymentIsApproved() {
        await assert.assertTextInElement(this.successMessage, translate('payments.scheduledapprovedMessage'));
    }

    async sendNowScheduledPayment() {
        await ui.click(this.page, this.firstThreeDotsButton);
        await ui.click(this.page, this.firstSendNowButton);
    }

    async confirmSendNow() {
        await ui.click(this.page, this.confrimSendNowButton);
    }

    async editScheduledPayment() {
        await ui.click(this.page, this.firstThreeDotsButton);
        await ui.click(this.page, this.editPaymentButton);
    }

    async updatePaymentAmount(amount: number) {
        await ui.fillText(this.page, this.newPaymentAmountInput, amount.toString());
    }

}