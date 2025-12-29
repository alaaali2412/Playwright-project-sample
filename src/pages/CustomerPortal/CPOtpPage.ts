import { Locator, Page, expect, test } from '@playwright/test';
import { ui, wait, assert } from '../../utils/reusables';

export class CPOtpPage {
    readonly page: Page;
    readonly otpTextTitle: Locator;
    readonly OtpInput: Locator;
    readonly errorMessage: Locator;
    private locale: string;

    constructor(page: Page) {
        this.page = page;
        this.locale = test.info().project.use.locale || 'en';
        this.OtpInput = page.getByRole('textbox').first();
        this.errorMessage = page.locator('div#error-messages');
        this.otpTextTitle = page.locator('h3', { hasText: 'Enter your 6-digit verification code' })
    }

    async verifyOtpTextTitleIsDisplayed() {
        await expect(this.otpTextTitle).toContainText('Enter your 6-digit verification code');
        await assert.assertTextInElement(this.otpTextTitle, 'Enter your 6-digit verification code');
    }

    async verifyOtpPageIsDisplayed() {
        await assert.assertUrlIncluded(this.page, /otp?\//);
        await wait.waitForNetworkIdle(this.page);
    }

    async setOtp(otp: string) {
        await ui.pressSequentiallyOnKeyboard(this.page,this.OtpInput, otp);
        await wait.waitForNetworkIdle(this.page);
    }

}