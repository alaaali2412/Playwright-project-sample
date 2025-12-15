import {Locator, Page, expect} from '@playwright/test';
import { BasePage } from '../../utils/Web/BasePage';

export class CPMobileRegistration extends BasePage{

    readonly mobileRegistrationTitle: Locator;
        readonly mobileNumberInput: Locator;
        readonly inactiveSendOtpCodeButton: Locator;
        readonly activeSendOtpCodeButton: Locator;
    

    constructor(page: Page) {
        super(page);
        this.mobileRegistrationTitle = page.locator('#main-authorized')
        this.mobileNumberInput= page.getByTestId('pleaseEnterYourPhoneNumber');
        this.inactiveSendOtpCodeButton= page.locator('btn-invalid');
        this.activeSendOtpCodeButton= page.locator('.btn-primary.w-40');
    }

    async verifyMobileRegistrationPageIsDisplayed() {
        await this.mobileRegistrationTitle.waitFor({ state: 'visible' });
        await expect(this.mobileRegistrationTitle).toContainText('Please enter your phone number to receive a One-Time Password (OTP) for login.');
    }

    async setMobileNumber(mobileNumber: string) {
        await this.mobileNumberInput.pressSequentially(mobileNumber);
        await this.page.waitForTimeout(1000);
    }

    async clickOnSendOtpCodeButton() {
        await this.inactiveSendOtpCodeButton.waitFor({ state: 'hidden', timeout: 1000 });
        await this.activeSendOtpCodeButton.click();
    }

}
    
    