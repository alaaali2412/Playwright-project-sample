import { Locator, Page, expect, test } from "@playwright/test";
import { t } from "../../../translation";

export class ViewBeneficiaryPage {
    readonly page: Page;
    private locale: string;
    readonly beneficiaryDetailsSection: Locator;
    readonly sendMoneyButton: Locator;
    readonly threeDotsButton: Locator;
    readonly deleteBeneficiaryButton: Locator;
    readonly confirmDeleteButton: Locator;
    readonly successMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.locale = test.info().project.use.locale || 'en';
        this.beneficiaryDetailsSection = page.getByTestId('beneficiaries-details-content');
        this.sendMoneyButton = page.locator(`text=${t('beneficiary.sendMoneyButton', this.locale)}`);
        this.threeDotsButton = page.locator('button[data-v-aa77eba5]');
        this.deleteBeneficiaryButton = page.locator('button', {hasText: t('beneficiary.deleteBeneficiaryButton', this.locale),});
        this.confirmDeleteButton = page.getByTestId('beneficiaries-modal-button-confirm');
        this.successMessage = page.locator('p.the-toaster__title');
    }

    async verifyViewBeneficiaryPageIsDisplayed() {
        await expect(this.beneficiaryDetailsSection).toBeVisible();
    }

    async clickSendMoneyButton() {
        await expect(this.sendMoneyButton).toBeVisible();
        await this.sendMoneyButton.click();
    }

    async deleteBeneficiary() {
        await this.threeDotsButton.click();
        await expect(this.deleteBeneficiaryButton).toBeVisible();
        await this.deleteBeneficiaryButton.click();
    }

    async confirmDeleteBeneficiary() {
        await expect(this.confirmDeleteButton).toBeVisible();
        await this.confirmDeleteButton.click();
        await this.page.waitForLoadState('networkidle');
    }

    async verifyBeneficiaryDeletedSuccessfully() {
        await expect(this.successMessage).toContainText(t('beneficiary.beneficiaryDeletedToastMessage', this.locale));
    }

    async verifyBeneficiaryNotDeleted() {
        await expect(this.successMessage).toBeHidden();
    }

}