import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../../utils/Web/BasePage';
import mmsValidations from '../../testData/Pay/MMS/mmsValidations'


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
    readonly contactNameInput: Locator;
    readonly contactEmailInput: Locator;
    readonly contactDialCodeDropdown: Locator;
    readonly contactMobileNumberInput: Locator;
    readonly contactNationalIDInput: Locator;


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
        this.contactNameInput = page.getByTestId('decoratedModalBody').getByTestId('contactUserFullName');
        this.contactEmailInput = page.getByTestId('decoratedModalBody').getByTestId('contactUserEmailAddress');
        this.contactDialCodeDropdown = page.getByTestId('decoratedModalBody').getByText('Dial Code');
        this.contactMobileNumberInput = page.getByTestId('decoratedModalBody').getByTestId('contactUserMobileNumber');
        this.contactNationalIDInput = page.getByTestId('decoratedModalBody').getByTestId('contactUserNationalId');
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

    async setContactName(contactName: string) {
        await this.contactNameInput.fill(contactName);
    }

    async setContactEmail(contactEmail: string) {
        await this.contactEmailInput.fill(contactEmail);
    }

    async setContactMobileNumber(contactMobileNumber: string) {
        await this.mmsSelectValueFromDropdown(this.contactDialCodeDropdown, 'sa');
        await this.contactMobileNumberInput.fill(contactMobileNumber);
    }

    async setContactNationalID(contactNationalID: string) {
        await this.contactNationalIDInput.fill(contactNationalID);
    }

    async verifyMerchantInformationIsUpdatedSuccessfully() {
       await this.mmsVerifySuccessToastMessageIsDisplayed(mmsValidations.merchantUpdatedToastMessage);
    }

}