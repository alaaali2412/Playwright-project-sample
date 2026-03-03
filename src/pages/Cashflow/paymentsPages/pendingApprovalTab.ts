import { Locator, Page, expect, test } from "@playwright/test";
import { translate } from "../../../utils/translation";
import { ui, wait, assert } from '../../../utils/reusables';


export class pendingApprovalTab {
    readonly page: Page;
    readonly firstApproveButton: Locator;
    readonly firstThreeDotsButton: Locator;
    readonly successMessage: Locator;
    readonly rejectButton: Locator;
    readonly rejectReasonInput: Locator;
    readonly confirmRejectButton: Locator;

    constructor(page: Page) {
        this.firstApproveButton = page.locator('[data-testid="payments-button-approve"]:visible').first();
        this.firstThreeDotsButton = page.locator('[data-testid="payments-button-actions"]:visible').first();
        this.rejectButton = page.getByTestId('payments-button-reject');
        this.rejectReasonInput = page.locator('textarea[data-testid="payments-input-reason"]');
        this.confirmRejectButton = page.getByTestId('payments-modal-button-reject')
        this.successMessage = page.locator('p.the-toaster__title');
    }

    async approveFirstPendingPayment() {
        await ui.click(this.page, this.firstApproveButton);
    }

    async verifyApprovalSuccessMessage() {
        await assert.assertTextInElement(this.successMessage, translate('payments.approvalSuccessMessage'));
    }

    async verifyScheduledPaymentIsApproved() {
        await assert.assertTextInElement(this.successMessage, translate('payments.scheduledapprovedMessage'));
    }

    async rejectFirstPendingPayment() {
        await ui.click(this.page, this.firstThreeDotsButton);
        await ui.click(this.page, this.rejectButton);
    }

    async assertEmptyRejectReasonNotAccepted() {
        await assert.assertDisabledElement(this.confirmRejectButton);
    }

    async confirmRejection() {
        await ui.fillText(this.page, this.rejectReasonInput, 'Test Rejection');
        await ui.click(this.page, this.confirmRejectButton);
    }

    async verifyRejectionSuccessMessage() {
        await assert.assertTextInElement(this.successMessage, translate('payments.successRejectionPayment'));
    }
}