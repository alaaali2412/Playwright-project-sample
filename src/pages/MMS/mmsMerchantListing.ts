import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../../utils/Web/BasePage';
import mmsValidations from '../../testData/Pay/MMS/mmsValidations';
import { ui, wait, assert } from '../../utils/reusables';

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
        this.saveButton = page.getByTestId('modalSaveButton');
        this.savebuttonLoading = page.locator('.size-6.stroke-gray');
    }

    async clickOnAddMerchantButton() {
        await ui.click(this.page,this.addMerchantButton);
    }

    async setBusinessName(businessName: string) {
        await ui.fillText(this.page,this.businessNameInput, businessName);
    }

    async selectBusinessType(businessType: string) {
        await this.mmsSelectValueFromDropdown(this.busineddTypeDropdown, businessType);
    }

    async setUNN(unn: string) {
        await ui.fillText(this.page,this.unnInput, unn);
    }

    async clickOnSaveButton() {
        await this.saveButton.waitFor({ state: 'visible' });
        await this.saveButton.click();
        await wait.waitForTimeout(this.page,2);
        await wait.waitForDetachedElement(this.savebuttonLoading);
    }

    async verifyMerchantIsAddedSuccessfully() {
        await this.mmsVerifySuccessToastMessageIsDisplayed(mmsValidations.merchantAddedToastMessage);
    }
}