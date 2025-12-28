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
        this.saveButton = page.locator('[class$="ms-2"][data-testid="modalSaveButton"]');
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
        await wait.waitForTimeout(this.page,1);
        await assert.assertEnabledElement(this.saveButton);
        await ui.click(this.page,this.saveButton);
        await wait.waitForTimeout(this.page,2);
        await wait.waitForDetachedElement(this.savebuttonLoading);
    }

    async verifyMerchantIsAddedSuccessfully() {
        await this.mmsVerifySuccessToastMessageIsDisplayed(mmsValidations.merchantAddedToastMessage);
    }
}