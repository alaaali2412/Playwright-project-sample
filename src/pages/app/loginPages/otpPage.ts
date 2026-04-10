import { Locator, Page, expect } from '@playwright/test';
import { translate } from '../../../utils/translation';
import { ui, wait, assert } from '../../../utils/reusables';



export class OtpPage {
    readonly page: Page;
    readonly otpPageTitle: Locator;
    readonly otpTextTitle: Locator;
    readonly OtpInput: Locator;
    readonly errorMessage: Locator;
    readonly updatePhoneNumberLink: Locator;
    readonly confirmUpdatePhoneNumberButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.otpPageTitle = page.getByTestId('otp-modal-title');
        this.OtpInput = page.locator('input.fdx-input-pin__input');
        this.errorMessage = page.locator('(//li[@class="fdx-error-messages__list-item"])[1]');
        this.updatePhoneNumberLink = page.locator('(//p//button)[1]');
        this.confirmUpdatePhoneNumberButton = page.locator('(//p//button)[2]');
    }

    async verifyOtpPageIsDisplayed() {
        await wait.waitForURLToBeLoaded(this.page, /.*verify-otp/);
    }

    async verifyOtpWindowIsDisplayed() {
        await assert.assertVisibleElement(this.otpPageTitle);
    }

    async setOtp(otp: string) {
        for (let i = 0; i < otp.length; i++) {
            await ui.fillText(this.page,this.OtpInput.nth(i), otp[i]);
        }
        await wait.waitForDomContentLoaded(this.page);
    }

    async checkInvalidOtpError() {
        await assert.assertTextInElement(this.errorMessage, translate('otp.invalidOtpError'));
    }

    async checkLockedAccountError() {
        const loginPageError = this.page.locator('li.fdx-error-messages__list-item');
        const lockedText = translate('login.lockedAccountError');
        const isOnLoginPage = this.page.url().includes('/login');
        if (isOnLoginPage) {
            await assert.assertTextInElement(loginPageError, lockedText);
        } else {
            await assert.assertTextInElement(this.errorMessage, lockedText);
        }
    }

    async isLockedErrorDisplayed(): Promise<boolean> {
        const lockedText = translate('login.lockedAccountError');
        try {
            const loginPageError = this.page.locator('li.fdx-error-messages__list-item');
            const text = await loginPageError.first().textContent({ timeout: 2000 }) || '';
            return text.includes(lockedText);
        } catch {
            return false;
        }
    }

    async clickOnUpdatePhoneNumberLink() {
        await ui.click(this.page,this.updatePhoneNumberLink);
        await wait.waitForNetworkIdle(this.page);
        await ui.click(this.page,this.confirmUpdatePhoneNumberButton);
    }

}