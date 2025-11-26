import { Locator, Page, expect } from '@playwright/test';


export class OtpPage {
    readonly page: Page;
    readonly otpTextTitle: Locator;
    readonly OtpInput: Locator;
    readonly errorMessage: Locator;
    readonly lockedAccountMessage: Locator;
    readonly updatePhoneNumberLink: Locator;
    readonly confirmUpdatePhoneNumberButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.otpTextTitle = page.getByText('Enter Code');
        this.OtpInput = page.locator('//input[@aria-label=\'Enter PIN\']');
        this.errorMessage = this.page.getByText('Incorrect code. Please try again.');
        this.lockedAccountMessage = this.page.getByText('Your account has been locked due to too many failed attempts. Please contact support.');
        this.updatePhoneNumberLink = this.page.getByRole('button', { name: 'Update' })
        this.confirmUpdatePhoneNumberButton = this.page.getByRole('button', { name: 'Yes, proceed' })

    }

    async verifyOtpPageIsDisplayed() {
        await this.page.waitForURL('**/verify-otp');
        await this.otpTextTitle.waitFor({ state: 'visible' });
        await expect(this.otpTextTitle).toContainText('Enter Code');
    }

    async setOtp(otp: string) {
        for (let i = 0; i < otp.length; i++) {
            await this.OtpInput.nth(i).fill(otp[i]);
        }
        await this.page.waitForLoadState('networkidle');
    }

    async checkInvalidOtpError() {
        await expect(this.errorMessage).toBeVisible();
    }

    async checkLockedAccountError() {
        await expect(this.lockedAccountMessage).toBeVisible();
    }

    async clickOnUpdatePhoneNumberLink() {
        await this.updatePhoneNumberLink.click();
        await this.confirmUpdatePhoneNumberButton.click();
    }


}