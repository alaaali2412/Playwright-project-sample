import { Locator, Page, expect, test } from "@playwright/test";
import { t } from "../../utils/translation";

export class PaymentDetailsPage {
    readonly page: Page;
    private locale: string;
    readonly receiverBeneficiaryName: Locator;
    readonly listedBeneficiaries: Locator;
    readonly continueButton: Locator; 3
    readonly amountInput: Locator;
    readonly scheduleLaterOption: Locator;
    readonly successMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.locale = test.info().project.use.locale || 'en';
        this.receiverBeneficiaryName = page.getByTestId('move-money-beneficiary-name');
        this.listedBeneficiaries = page.locator('[data-testid*="move-money-item-beneficiary"]');
        this.continueButton = page.getByTestId('move-money-button-continue');
        this.amountInput = page.getByTestId('move-money-input-amount');
        this.scheduleLaterOption = page.locator('input[value="schedule"]');
        this.successMessage = page.locator('p.the-toaster__title');
    }

    async assertReceiverBeneficiaryNameAppearsInPaymentDetails() {
        await expect(this.receiverBeneficiaryName).toBeVisible();
    }

    async selectFirstBeneficiaryFromList() {
        await this.listedBeneficiaries.first().click();
        await this.page.waitForTimeout(500);
    }

    async fillAmountInput(amount: string) {
        await this.amountInput.pressSequentially(amount+'00');
    }

    async selectWhenToSendOption(option: string = 'Now') {
        if (option === 'Now') {
            return;
        } else {
            await this.scheduleLaterOption.click();
            await this.page.waitForTimeout(500);
            //To be implemented later
        }
        await this.page.waitForTimeout(500);
    }

    async clickOnContinueButton() {
        await this.continueButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async verifyPaymentIsSubmittedForApproval() {
        await expect(this.successMessage).toContainText(t('payments.successApprovalPayment', this.locale));
    }

}
