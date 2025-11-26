import { Locator, Page, expect } from '@playwright/test';


export class CPOtpPage {
    readonly page: Page;
    readonly otpTextTitle: Locator;
    readonly OtpInput: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.otpTextTitle = page.getByText('Enter your 6-digit verification code');
        this.OtpInput = page.locator('div[data-testid="otpInput"] input');
        this.errorMessage = this.page.getByText('Please re-fresh the page and try to log-in again.');
    }

    async verifyOtpPageIsDisplayed() {
        await this.page.waitForURL('**/verify-otp');
        await this.otpTextTitle.waitFor({ state: 'visible' });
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

}