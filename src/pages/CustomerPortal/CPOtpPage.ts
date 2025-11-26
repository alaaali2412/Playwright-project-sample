import { Locator, Page, expect } from '@playwright/test';


export class CPOtpPage {
    readonly page: Page;
    readonly otpTextTitle: Locator;
    readonly OtpInput: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.OtpInput = page.locator('input.input');
        this.errorMessage = page.locator('div#error-messages');
    }

    async verifyOtpPageIsDisplayed() {
        await this.page.waitForLoadState('networkidle');
        await expect(this.page).toHaveURL(/otp?\//);
    }

    async setOtp(otp: string) {
        for (let i = 0; i < otp.length; i++) {
            await this.OtpInput.nth(i).fill(otp[i]);
        }
        await this.page.waitForLoadState('networkidle');
        
    }

    async checkInvalidOtpError() {
        await expect(this.errorMessage).toBeVisible();
        await expect(this.errorMessage).toContainText(/Incorrect OTP|غير صحيح/);
    }

}