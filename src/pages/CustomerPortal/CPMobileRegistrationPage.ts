import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from '../../utils/Web/BasePage';
import { ui, wait, assert } from '../../utils/reusables';

export class CPMobileRegistrationPage extends BasePage {

    readonly mobileRegistrationTitle: Locator;
    readonly mobileNumberInput: Locator;
    readonly inactiveSendOtpCodeButton: Locator;
    readonly activeSendOtpCodeButton: Locator;


    constructor(page: Page) {
        super(page);
        this.mobileRegistrationTitle = page.locator('#main-authorized')
        this.mobileNumberInput = page.getByTestId('pleaseEnterYourPhoneNumber');
        this.inactiveSendOtpCodeButton = page.locator('btn-invalid');
        this.activeSendOtpCodeButton = page.locator('.btn-primary.w-40');
    }

    async verifyMobileRegistrationPageIsDisplayed() {
        await assert.assertTextInElement(this.mobileRegistrationTitle, 'Please enter your phone number to receive a One-Time Password (OTP) for login.');
    }

    async setMobileNumber(mobileNumber: string) {
        await ui.pressSequentiallyOnKeyboard(this.page,this.mobileNumberInput, mobileNumber);
        await wait.waitForTimeout(this.page,1);
    }

    async clickOnSendOtpCodeButton() {
        await wait.waitForHiddenElement(this.inactiveSendOtpCodeButton, 1000);
        await ui.click(this.page,this.activeSendOtpCodeButton);
    }

}

