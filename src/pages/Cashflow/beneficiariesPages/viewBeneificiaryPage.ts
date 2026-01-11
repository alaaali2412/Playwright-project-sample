import { Locator, Page, expect, test } from "@playwright/test";
import { translate } from "../../../utils/translation";
import { ui, wait, assert } from '../../../utils/reusables';

export class ViewBeneficiaryPage {
    readonly page: Page;
    readonly beneficiaryDetailsSection: Locator;
    readonly sendMoneyButton: Locator;
    readonly threeDotsButton: Locator;
    readonly deleteBeneficiaryButton: Locator;
    readonly confirmDeleteButton: Locator;
    readonly successMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.beneficiaryDetailsSection = page.getByTestId('beneficiaries-details-content');
        this.sendMoneyButton = page.locator(`text=${translate('beneficiary.sendMoneyButton')}`);
        this.threeDotsButton = page.locator('button[data-v-aa77eba5]');
        this.deleteBeneficiaryButton = page.locator('button', {hasText: translate('beneficiary.deleteBeneficiaryButton')});
        this.confirmDeleteButton = page.getByTestId('beneficiaries-modal-button-confirm');
        this.successMessage = page.locator('p.the-toaster__title');
    }

    async verifyViewBeneficiaryPageIsDisplayed() {
        await assert.assertVisibleElement(this.beneficiaryDetailsSection);
    }

    async clickSendMoneyButton() {
        await ui.click(this.page,this.sendMoneyButton);
    }

    async deleteBeneficiary() {
        await ui.click(this.page,this.threeDotsButton);
        await ui.click(this.page,this.deleteBeneficiaryButton);
    }

    async confirmDeleteBeneficiary() {
        await ui.click(this.page,this.confirmDeleteButton);
        await wait.waitForNetworkIdle(this.page);
    }

    async verifyBeneficiaryDeletedSuccessfully() {
        await assert.assertTextInElement(this.successMessage, translate('beneficiary.beneficiaryDeletedToastMessage'));
    }

    async verifyBeneficiaryNotDeleted() {
        await assert.assertHiddenElement(this.successMessage);
    }

}