import { Locator, Page, expect, test } from "@playwright/test";
import { translate } from "../../../utils/translation";
import { ui, wait, assert } from '../../../utils/reusables';

export class PaymentDetailsPage {
    readonly page: Page;
    readonly receiverBeneficiaryName: Locator;
    readonly listedBeneficiaries: Locator;
    readonly continueButton: Locator;
    readonly amountInput: Locator;
    readonly successMessage: Locator;
    readonly paymentDoneMessage: Locator;
    readonly confirmPaymentButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.receiverBeneficiaryName = page.getByTestId('move-money-beneficiary-name');
        this.listedBeneficiaries = page.locator('[data-testid*="move-money-item-beneficiary"]');
        this.continueButton = page.getByTestId('move-money-button-continue');
        this.amountInput = page.getByTestId('move-money-input-amount');
        this.successMessage = page.locator('p.the-toaster__title');
        this.paymentDoneMessage = page.getByTestId('move-money-pending-title');
        this.confirmPaymentButton = page.locator('button').filter({ hasText: translate('payments.confirmPaymentButton') });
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

}
