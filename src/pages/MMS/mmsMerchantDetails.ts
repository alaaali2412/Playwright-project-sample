import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../../utils/Web/BasePage';


export class  MMSMerchantDetailsPage extends BasePage {

    readonly merchantNameValue: Locator;
    readonly updateMerchcantInformationButton: Locator;
    readonly f5AccountNumberInput: Locator;
    readonly updatePersonalInformationButton: Locator;
    readonly ownerFullNameInput: Locator;
    readonly ownerEmailAddressInput: Locator;
    readonly ownerMobileNumberInput: Locator;
    readonly ownerNationalIDInput: Locator;
    readonly ownerIsContactCheckbox: Locator;
    readonly successToastMessage: Locator;


    constructor(page: Page) {
        super(page);
        this.merchantNameValue = page.getByTestId('merchantDetails').locator('h1');
        this.updateMerchcantInformationButton = page.getByTestId('updateMerchantInfo');
        this.f5AccountNumberInput = page.getByTestId('decoratedModalBody').getByTestId('f5AccountNumber');
        this.updatePersonalInformationButton = page.getByTestId('personalInfoUpdateInformation');
        this.ownerFullNameInput = page.getByTestId('decoratedModalBody').getByTestId('ownerFullName');
        this.ownerEmailAddressInput = page.getByTestId('decoratedModalBody').getByTestId('ownerEmailAddress');
        this.ownerMobileNumberInput = page.getByTestId('decoratedModalBody').getByTestId('ownerMobileNumber');
        this.ownerNationalIDInput = page.getByTestId('decoratedModalBody').getByTestId('ownerNationalId');
        this.ownerIsContactCheckbox = page.getByTestId('decoratedModalBody').getByTestId('ownerIsTheContactPerson');
        this.successToastMessage = page.locator('#app');
        
    }

    async verifyBusinessNameIsDisplayed(businessName) {
        await this.merchantNameValue.waitFor({ state: 'visible' });
        await expect(this.merchantNameValue).toHaveText(businessName);
    }

    async clickOnUpdateMerchantInformationButton() {
        await this.updateMerchcantInformationButton.click();
    }

    async setF5AccountNumber(f5AccountNumber: string) {
        await this.f5AccountNumberInput.pressSequentially(f5AccountNumber);
    }

    async clickOnUpdatePersonalInformationButton() {
        await this.updatePersonalInformationButton.click();
    }

    async setOwnerFullName(ownerFullName: string) {
        await this.ownerFullNameInput.fill(ownerFullName);
    }

    async setOwnerEmailAddress(ownerEmailAddress: string) {
        await this.ownerEmailAddressInput.fill(ownerEmailAddress);
    }

    async setOwnerMobileNumber(ownerMobileNumber: string) {
        await this.ownerMobileNumberInput.fill(ownerMobileNumber);
    }

    async setOwnerNationalID(ownerNationalID: string) {
        await this.ownerNationalIDInput.fill(ownerNationalID);
    }

    async clickOnOwnerIsContactPerson() {
        await this.ownerIsContactCheckbox.click();
    }

    async verifyMerchantInformationIsUpdatedSuccessfully() {
        await this.successToastMessage.waitFor({ state: 'visible' });
        await expect(this.successToastMessage).toContainText('Merchant updated successfully.');
    }


}