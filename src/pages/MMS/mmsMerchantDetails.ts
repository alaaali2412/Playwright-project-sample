import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../../utils/Web/BasePage';
import mmsValidations from '../../testData/Pay/MMS/mmsValidations';
import { ui, wait, assert } from '../../utils/reusables';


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
    readonly contactMobileNumberInput: Locator;
    readonly contactNationalIDInput: Locator;


    constructor(page: Page) {
        super(page);
        this.merchantNameValue = page.getByTestId('merchantDetails').locator('h1');
        this.updateMerchcantInformationButton = page.getByTestId('updateMerchantInfo');
        this.f5AccountNumberInput = page.getByTestId('merchantUpdateDetails').getByTestId('f5AccountNumber');
        this.updatePersonalInformationButton = page.getByTestId('personalInfoUpdateInformation');
        this.ownerFullNameInput = page.getByTestId('merchantUpdatePersonalInfoModal').getByTestId('ownerFullName');
        this.ownerEmailAddressInput = page.getByTestId('merchantUpdatePersonalInfoModal').getByTestId('ownerEmailAddress');
        this.ownerMobileNumberInput = page.getByTestId('merchantUpdatePersonalInfoModal').getByTestId('ownerMobileNumber');
        this.ownerNationalIDInput = page.getByTestId('merchantUpdatePersonalInfoModal').getByTestId('ownerNationalId');
        this.ownerIsContactCheckbox = page.getByTestId('merchantUpdatePersonalInfoModal').getByTestId('ownerIsTheContactPerson');
        this.contactNameInput = page.getByTestId('merchantUpdatePersonalInfoModal').getByTestId('contactUserFullName');
        this.contactEmailInput = page.getByTestId('merchantUpdatePersonalInfoModal').getByTestId('contactUserEmailAddress');
        this.contactMobileNumberInput = page.getByTestId('merchantUpdatePersonalInfoModal').getByTestId('contactUserMobileNumber');
        this.contactNationalIDInput = page.getByTestId('merchantUpdatePersonalInfoModal').getByTestId('contactUserNationalId');
    }

    async verifyBusinessNameIsDisplayed(businessName) {
        await assert.assertTextInElement(this.merchantNameValue, businessName);
    }

    async clickOnUpdateMerchantInformationButton() {
        await ui.click(this.page,this.updateMerchcantInformationButton);
    }

    async setF5AccountNumber(f5AccountNumber: string) {
        await ui.pressSequentiallyOnKeyboard(this.page,this.f5AccountNumberInput, f5AccountNumber);
    }

    async clickOnUpdatePersonalInformationButton() {
        await ui.click(this.page,this.updatePersonalInformationButton);
    }

    async setOwnerFullName(ownerFullName: string) {
        await ui.fillText(this.page,this.ownerFullNameInput, ownerFullName);
    }

    async setOwnerEmailAddress(ownerEmailAddress: string) {
        await ui.fillText(this.page,this.ownerEmailAddressInput, ownerEmailAddress);
    }

    async setOwnerMobileNumber(ownerMobileNumber: string) {
        await ui.fillText(this.page,this.ownerMobileNumberInput, ownerMobileNumber);
    }

    async setOwnerNationalID(ownerNationalID: string) {
        await ui.fillText(this.page,this.ownerNationalIDInput, ownerNationalID);
    }

    async clickOnOwnerIsContactPerson() {
        await ui.click(this.page,this.ownerIsContactCheckbox);
    }

    async setContactName(contactName: string) {
        await ui.fillText(this.page,this.contactNameInput, contactName);
    }

    async setContactEmail(contactEmail: string) {
        await ui.fillText(this.page,this.contactEmailInput, contactEmail);
    }

    async setContactMobileNumber(contactMobileNumber: string) {
        await ui.fillText(this.page,this.contactMobileNumberInput, contactMobileNumber);
    }

    async setContactNationalID(contactNationalID: string) {
        await ui.fillText(this.page,this.contactNationalIDInput, contactNationalID);
    }

    async verifyMerchantInformationIsUpdatedSuccessfully() {
       await this.mmsVerifySuccessToastMessageIsDisplayed(mmsValidations.merchantUpdatedToastMessage);
    }

}