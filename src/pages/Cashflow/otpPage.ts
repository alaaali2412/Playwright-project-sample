import { Locator, Page, expect } from '@playwright/test';


export class OtpPage {
    readonly page: Page;
    readonly otpTextTitle: Locator;
    readonly OtpInput: Locator;
    readonly errorMessage: Locator;
    readonly updatePhoneNumberLink: Locator;
    readonly confirmUpdatePhoneNumberButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.OtpInput = page.locator('input[inputmode="numeric"]');
        this.errorMessage = page.locator('(//li[@class="fdx-error-messages__list-item"])[1]');
        this.updatePhoneNumberLink = page.locator('(//p//button)[1]');
        this.confirmUpdatePhoneNumberButton = page.locator('(//p//button)[2]');

    }

    async verifyOtpPageIsDisplayed() {
        await this.page.waitForURL('**/verify-otp');
    }

    async setOtp(otp: string) {
        for (let i = 0; i < otp.length; i++) {
            await this.OtpInput.nth(i).fill(otp[i]);
        }
        await this.page.waitForLoadState('networkidle');
    }

    async checkInvalidOtpError() {
        await expect(this.errorMessage).toBeVisible();
        await expect(this.errorMessage).toContainText(/Incorrect code|غير صحيح/);
    }

    async checkLockedAccountError() {
        await expect(this.errorMessage).toBeVisible();
        await expect(this.errorMessage).toContainText(/Your account has been locked|تم قفل حسابك/);
    }

    async clickOnUpdatePhoneNumberLink() {
        await this.updatePhoneNumberLink.click();
        await this.confirmUpdatePhoneNumberButton.click();
    }


}