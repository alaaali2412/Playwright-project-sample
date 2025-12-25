import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../../utils/Web/BasePage';
import mmsValidations from '../../testData/Pay/MMS/mmsValidations'

export class MMSMerchantListingPage extends BasePage {
    readonly addMerchantButton: Locator;
    readonly businessNameInput: Locator;
    readonly busineddTypeDropdown: Locator;
    readonly unnInput: Locator;
    readonly saveButton: Locator;
    readonly savebuttonLoading: Locator;

    constructor(page: Page) {
        super(page);
        this.addMerchantButton = page.getByTestId('addMerchant');
        this.businessNameInput = page.getByTestId('businessName');
        this.busineddTypeDropdown = page.getByTestId('businessType');
        this.unnInput = page.getByTestId('unn');
        this.saveButton = page.locator('[class$="ms-2"][data-testid="modalSaveButton"]');
        this.savebuttonLoading = page.locator('.size-6.stroke-gray');
    }

    async clickOnAddMerchantButton() {
        await this.addMerchantButton.click();
    }

    async setBusinessName(businessName: string) {
        await this.businessNameInput.fill(businessName)
    }

    async selectBusinessType(businessType: string) {
        await this.mmsSelectValueFromDropdown(this.busineddTypeDropdown, businessType);
    }

    async setUNN(unn: string) {
        await this.unnInput.fill(unn);
    }

    async clickOnSaveButton() {
        await this.page.waitForTimeout(1000);
        await expect(this.saveButton).toBeEnabled();
        await this.saveButton.click();
        await this.page.waitForTimeout(2000);
        await this.savebuttonLoading.waitFor({ state: 'detached' });
    }

    async verifyMerchantIsAddedSuccessfully() {
        await this.mmsVerifySuccessToastMessageIsDisplayed(mmsValidations.merchantAddedToastMessage);
    }
}